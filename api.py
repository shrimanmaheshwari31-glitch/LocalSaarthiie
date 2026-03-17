import os
import io
import pandas as pd
import google.generativeai as genai
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from dotenv import load_dotenv
from datetime import datetime

# ── Load environment variables ────────────────────────────────────────────────
load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

# ── In-memory data store ──────────────────────────────────────────────────────
class DataStore:
    """Holds all vendor data in memory — base CSV + uploads + manual entries."""

    def __init__(self):
        self.base_df: Optional[pd.DataFrame] = None
        self.uploaded_df: Optional[pd.DataFrame] = None
        self.manual_rows: list[dict] = []

    def load_base(self):
        try:
            base_path = os.path.dirname(__file__)
            csv_path = os.path.join(base_path, "public", "vendor_data.csv")
            if not os.path.exists(csv_path):
                csv_path = os.path.join(base_path, "single_vendor_grocery_ai_dataset.csv")
            self.base_df = pd.read_csv(csv_path)
            print(f"✅ Loaded base dataset: {len(self.base_df)} rows")
        except Exception as e:
            print(f"⚠️  Could not load base CSV: {e}")
            self.base_df = pd.DataFrame()

    def combined(self) -> pd.DataFrame:
        frames = []
        if self.base_df is not None and len(self.base_df):
            frames.append(self.base_df)
        if self.uploaded_df is not None and len(self.uploaded_df):
            frames.append(self.uploaded_df)
        if self.manual_rows:
            frames.append(pd.DataFrame(self.manual_rows))
        if not frames:
            return pd.DataFrame()
        return pd.concat(frames, ignore_index=True)

store = DataStore()

# ── Business summary generator ────────────────────────────────────────────────
def build_summary(df: pd.DataFrame) -> str:
    if df.empty:
        return "No data available yet."

    cols = df.columns.tolist()
    summary_parts = []

    # Revenue
    if "revenue" in cols:
        total_rev = df["revenue"].sum()
        summary_parts.append(f"Total Revenue: ${total_rev:,.2f}")

    # Top products by revenue
    if "product_name" in cols and "revenue" in cols:
        top = df.groupby("product_name")["revenue"].sum().sort_values(ascending=False).head(5)
        summary_parts.append("Top 5 Products by Revenue: " + ", ".join(
            [f"{k} (${v:,.0f})" for k, v in top.items()]
        ))

    # Conversion
    if "views_count" in cols and "purchases_count" in cols and "product_name" in cols:
        agg = df.groupby("product_name").agg(
            views=("views_count", "sum"),
            purchases=("purchases_count", "sum")
        )
        agg["conv"] = agg["purchases"] / (agg["views"] + 1)
        best = agg.sort_values("conv", ascending=False).head(3)
        worst = agg.sort_values("conv", ascending=True).head(3)
        summary_parts.append("Best Converting: " + ", ".join(
            [f"{k} ({v:.1%})" for k, v in best["conv"].items()]
        ))
        summary_parts.append("Worst Converting: " + ", ".join(
            [f"{k} ({v:.1%})" for k, v in worst["conv"].items()]
        ))

    # Peak hours
    if "hour" in cols and "purchases_count" in cols:
        peak = df.groupby("hour")["purchases_count"].sum().sort_values(ascending=False).head(3)
        summary_parts.append("Peak Purchase Hours: " + ", ".join(
            [f"{int(h)}:00 ({int(c)} purchases)" for h, c in peak.items()]
        ))

    # Demand
    if "demand_score" in cols and "product_name" in cols:
        dem = df.groupby("product_name")["demand_score"].mean().sort_values(ascending=False).head(5)
        summary_parts.append("Highest Demand: " + ", ".join(
            [f"{k} ({v:.2f})" for k, v in dem.items()]
        ))

    return "\n".join(summary_parts)


# ── FastAPI setup ─────────────────────────────────────────────────────────────
app = FastAPI(title="VendorAI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup():
    store.load_base()


# ── Pydantic models ──────────────────────────────────────────────────────────
class ChatRequest(BaseModel):
    message: str
    history: List[Dict[str, Any]] = []

class SaleEntry(BaseModel):
    product_name: str
    price: float
    quantity: int
    timestamp: Optional[str] = None


# ── Endpoints ─────────────────────────────────────────────────────────────────

# 1) Serve combined data as JSON to the frontend
@app.get("/data")
def get_data():
    df = store.combined()
    if df.empty:
        return {"rows": [], "columns": []}
    return {"rows": df.fillna("").to_dict(orient="records"), "columns": df.columns.tolist()}

# 2) Upload CSV
@app.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        new_df = pd.read_csv(io.BytesIO(contents))
        store.uploaded_df = new_df
        return {"message": f"Uploaded successfully — {len(new_df)} rows loaded.", "columns": new_df.columns.tolist()}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to parse CSV: {e}")

# 3) Manual sale entry
@app.post("/add_sale")
def add_sale(entry: SaleEntry):
    row = {
        "product_name": entry.product_name,
        "price": entry.price,
        "quantity": entry.quantity,
        "revenue": entry.price * entry.quantity,
        "timestamp": entry.timestamp or datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "purchases_count": entry.quantity,
        "views_count": 0,
        "clicks_count": 0,
    }
    store.manual_rows.append(row)
    return {"message": "Sale recorded successfully.", "total_manual_entries": len(store.manual_rows)}

# 4) Chat — no API key from frontend
MODEL_NAME = "gemini-2.5-flash"

@app.post("/chat")
def chat_endpoint(request: ChatRequest):
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="Gemini API key not configured on server.")

    df = store.combined()
    data_context = build_summary(df)

    system_prompt = f"""You are VendorAI, an intelligent business assistant for local vendors.
You have access to the vendor's real-time business data:

{data_context}

Rules:
- Keep all responses EXTREMELY concise (2-3 sentences max).
- When giving business advice, ALWAYS structure responses as:
  Trend Insight: [1 sentence]
  Recommended Action: [1 sentence]
  Expected Benefit: [1 sentence]
- If user asks greetings, reply conversationally in 1 sentence.
- Reference actual product names and numbers from the data above.
"""

    try:
        model = genai.GenerativeModel(MODEL_NAME, system_instruction=system_prompt)
        gemini_history = []
        for msg in request.history:
            gemini_history.append({"role": msg["role"], "parts": [msg["parts"]]})

        chat_session = model.start_chat(history=gemini_history)
        response = chat_session.send_message(request.message)
        return {"response": response.text}
    except Exception as e:
        print(f"Gemini API Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="0.0.0.0", port=8000, reload=True)
