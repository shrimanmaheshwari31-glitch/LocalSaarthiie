import { motion } from "motion/react";
import { Bot, Zap, TrendingUp, Shield, Globe, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI-Powered Responses",
    description: "Natural language processing that understands context and provides human-like conversations.",
  },
  {
    icon: Zap,
    title: "Instant Answers",
    description: "Respond to customer inquiries in milliseconds, 24/7, without any wait time.",
  },
  {
    icon: TrendingUp,
    title: "Boost Conversions",
    description: "Increase sales by 40% with personalized product recommendations and support.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance with GDPR, SOC 2, and other standards.",
  },
  {
    icon: Globe,
    title: "Multi-Channel",
    description: "Deploy across web, mobile, social media, and messaging platforms seamlessly.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Track performance, customer satisfaction, and ROI with detailed insights.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">Everything You Need to Succeed</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help you engage customers and grow your business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="size-6 text-primary" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
