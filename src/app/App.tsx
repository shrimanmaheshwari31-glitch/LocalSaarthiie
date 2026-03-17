import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { ChatbotDemo } from "./components/ChatbotDemo";
import { Pricing } from "./components/Pricing";
import { Testimonials } from "./components/Testimonials";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="dark min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <ChatbotDemo />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
