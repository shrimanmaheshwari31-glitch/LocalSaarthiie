import { motion } from "motion/react";
import { ArrowRight, MessageSquare } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-accent/10 to-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 md:p-16 text-center text-primary-foreground shadow-2xl relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 size-32 border-2 border-primary-foreground rounded-full" />
            <div className="absolute bottom-10 right-10 size-40 border-2 border-primary-foreground rounded-full" />
          </div>

          <div className="relative z-10">
            <MessageSquare className="size-16 mx-auto mb-6 opacity-90" />
            
            <h2 className="text-4xl md:text-5xl mb-4">
              Ready to Transform Your Customer Experience?
            </h2>
            
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses using AI to boost sales, improve engagement, and delight customers 24/7.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button className="group px-8 py-4 bg-background text-foreground rounded-lg hover:bg-background/90 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl">
                Start Your Free Trial
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-primary-foreground rounded-lg hover:bg-primary-foreground/10 transition-all">
                Schedule a Demo
              </button>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm opacity-75">
              <div className="flex items-center gap-2">
                ✓ 14-day free trial
              </div>
              <div className="flex items-center gap-2">
                ✓ No credit card required
              </div>
              <div className="flex items-center gap-2">
                ✓ Cancel anytime
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
