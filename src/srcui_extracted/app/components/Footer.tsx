import { MessageSquare, Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
  const footerLinks = {
    Product: ["Features", "Pricing", "Integrations", "API", "Demo"],
    Company: ["About", "Blog", "Careers", "Press", "Partners"],
    Resources: ["Documentation", "Help Center", "Community", "Tutorials", "Status"],
    Legal: ["Privacy", "Terms", "Security", "Cookies", "Compliance"],
  };

  return (
    <footer className="bg-accent/5 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="size-8 text-primary" />
              <span className="text-xl">VendorAI</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              AI-powered business intelligence specifically designed for local vendors and shop owners.
            </p>
            <div className="flex gap-3">
              <a href="#" className="size-8 flex items-center justify-center rounded-full bg-accent hover:bg-accent/70 transition-colors">
                <Twitter className="size-4" />
              </a>
              <a href="#" className="size-8 flex items-center justify-center rounded-full bg-accent hover:bg-accent/70 transition-colors">
                <Linkedin className="size-4" />
              </a>
              <a href="#" className="size-8 flex items-center justify-center rounded-full bg-accent hover:bg-accent/70 transition-colors">
                <Github className="size-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4 text-sm">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 ChatAI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
