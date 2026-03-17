import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc",
    image: "https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGV4ZWN1dGl2ZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzM2NTYyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    content: "This AI chatbot transformed our customer service. We saw a 45% increase in customer satisfaction and reduced response time from hours to seconds.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Marketing Director, GrowthLab",
    image: "https://images.unsplash.com/photo-1758519291037-db9ec86cda69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZW50cmVwcmVuZXVyJTIwc21pbGluZ3xlbnwxfHx8fDE3NzM3MzQyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    content: "The ROI has been incredible. We're handling 3x more inquiries with the same team size, and our conversion rates have never been better.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "VP of Operations, RetailPro",
    image: "https://images.unsplash.com/photo-1556745753-b2904692b3cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMGhhcHB5JTIwY3VzdG9tZXJ8ZW58MXx8fHwxNzczNzM0MjkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    content: "Implementation was seamless and the support team was amazing. Our customers love the instant responses and personalized recommendations.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 px-4 bg-accent/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">Loved by Thousands of Businesses</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our customers have to say about their experience with our AI chatbot.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <Quote className="size-10 text-primary/20 mb-4" />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="size-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="size-12 rounded-full object-cover"
                />
                <div>
                  <div>{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 px-8 py-4 bg-card border border-border rounded-full">
            <div className="text-center">
              <div className="text-3xl mb-1">4.9/5</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-center">
              <div className="text-3xl mb-1">5,000+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-center">
              <div className="text-3xl mb-1">10M+</div>
              <div className="text-sm text-muted-foreground">Conversations</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
