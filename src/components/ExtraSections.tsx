/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CheckCircle2, Quote } from "lucide-react";

export const WhyChooseUs = () => {
  const reasons = [
    "Transparency and integrity in every deal",
    "High-quality standards for construction",
    "Client-focused tailored solutions",
    "Affordable services without compromise",
    "Expert guidance from industry leaders",
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative rounded-3xl overflow-hidden h-[600px] shadow-2xl order-2 lg:order-1 group">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=100&w=1200" 
            alt="Construction Excellence" 
            className="w-full h-full object-cover contrast-115 saturate-110 brightness-105 transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2"
        >
          <p className="text-accent uppercase tracking-widest mb-4 font-display font-semibold text-xs">Differentiation</p>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-primary">Why Choose Us</h2>
          <div className="space-y-6">
            {reasons.map((r, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="bg-accent/10 p-1 rounded-full text-accent mt-1">
                  <CheckCircle2 className="w-5 h-5 font-bold" />
                </div>
                <p className="text-primary/70 text-lg font-medium">{r}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const reviews = [
    {
      text: "Professional and reliable service. They handled my construction project with extreme precision and transparency. Highly recommended for anyone looking for quality.",
      author: "Sarah Johnson",
      role: "Homeowner"
    },
    {
      text: "They guided me through my first property investment journey. Their consultancy services are top-notch and they really care about client success.",
      author: "Michael Chen",
      role: "Real Estate Investor"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <Quote className="absolute -top-10 -left-10 w-48 h-48 text-primary opacity-5 -z-10" />
        
        <div className="text-center mb-16">
          <p className="text-accent uppercase tracking-widest mb-4 font-display font-semibold text-xs">Social Proof</p>
          <h2 className="text-4xl md:text-5xl font-serif text-primary">What Our Clients Say</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[3rem] shadow-xl relative"
            >
              <div className="text-accent mb-6">
                <Quote className="w-8 h-8 fill-accent" />
              </div>
              <p className="text-xl md:text-2xl font-serif italic mb-8 leading-relaxed text-primary/80">"{r.text}"</p>
              <div>
                <h4 className="font-display font-bold text-primary">{r.author}</h4>
                <p className="text-primary/50 text-sm">{r.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Contact = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-accent uppercase tracking-widest mb-4 font-display font-semibold text-xs">Get In Touch</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 text-primary shadow-text">Ready to Start Your Real Estate Journey?</h2>
            
            <div className="space-y-8 mt-12">
              <div>
                <p className="text-sm uppercase tracking-widest text-primary/40 mb-2 font-display">Call Us</p>
                <p className="text-2xl font-serif text-primary">08102480531</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest text-primary/40 mb-2 font-display">Email Us</p>
                <p className="text-2xl font-serif text-primary">info@omegatrinityview.com</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest text-primary/40 mb-2 font-display">Visit Us</p>
                <p className="text-2xl font-serif text-primary">Lagos, Nigeria</p>
              </div>
            </div>
          </div>

          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-secondary p-8 md:p-12 rounded-[3rem] shadow-sm border border-primary/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-display font-semibold mb-2 ml-2">Name</label>
                  <input type="text" className="w-full bg-white border-none rounded-2xl p-4 focus:ring-2 focus:ring-accent outline-none transition-all" placeholder="Enter your name" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-display font-semibold mb-2 ml-2">Email</label>
                  <input type="email" className="w-full bg-white border-none rounded-2xl p-4 focus:ring-2 focus:ring-accent outline-none transition-all" placeholder="Enter your email" />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-display font-semibold mb-2 ml-2">Message</label>
                <textarea rows={5} className="w-full bg-white border-none rounded-3xl p-4 focus:ring-2 focus:ring-accent outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-accent hover:bg-gold text-white py-5 rounded-none font-display font-bold uppercase tracking-[0.3em] text-xs transition-all shadow-2xl active:scale-[0.98]">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
