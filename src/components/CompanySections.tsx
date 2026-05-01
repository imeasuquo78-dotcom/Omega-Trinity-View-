/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Hammer, Home, Users, Briefcase, ChevronRight } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 text-white">
        <img 
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=100&w=2000" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover brightness-[0.6] contrast-110"
        />
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-sm uppercase tracking-[0.3em] mb-6 font-display font-medium"
        >
          Building Excellence Since 2021
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-display font-black mb-8 leading-tight tracking-tighter"
        >
          <span className="text-white">ΩMEGA</span> <br /> 
          <span className="text-gold-gradient drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">TRINITY</span> <br />
          <span className="text-white text-4xl md:text-6xl lg:text-7xl font-serif italic tracking-normal block mt-4 opacity-90">View</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12"
        >
          <a href="#contact" className="bg-white text-primary hover:bg-accent hover:text-white px-10 py-5 rounded-none transition-all duration-500 font-display text-xs tracking-[0.3em] uppercase font-bold shadow-2xl">
            Book Consultation
          </a>
          <a href="#projects" className="border border-white/20 hover:border-accent text-white px-10 py-5 rounded-none transition-all duration-500 font-display text-xs tracking-[0.3em] uppercase backdrop-blur-sm">
            View Projects
          </a>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
};

export const About = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-secondary" id="about">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <p className="text-accent uppercase tracking-widest mb-4 font-display font-semibold text-xs">Our Legacy</p>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-primary">Committed to quality, trust, and architectural excellence.</h2>
          <p className="text-primary/70 leading-relaxed mb-6 text-lg">
            Omega Trinity View is a professional real estate and construction company committed to delivering value. We specialize in helping clients invest wisely, build confidently, and manage properties effectively.
          </p>
          <p className="text-primary/70 leading-relaxed text-lg">
            Our approach combines modern design sensibilities with rigorous construction standards, ensuring that every project we touch becomes a landmark of quality and a secure asset for the future.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 gap-4 h-[500px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-2xl mt-12 bg-gray-200"
          >
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=100&w=1000" alt="Building" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl mb-12 bg-gray-200"
          >
            <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=100&w=1000" alt="Construction" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Services = () => {
  const services = [
    {
      title: "Real Estate",
      desc: "Property sales, investment advisory, and secure transactions.",
      icon: <Home className="w-8 h-8" />,
    },
    {
      title: "Construction & Design",
      desc: "Modern building designs and quality construction services.",
      icon: <Hammer className="w-8 h-8" />,
    },
    {
      title: "Consultancy",
      desc: "Guidance for beginners entering real estate investment.",
      icon: <Users className="w-8 h-8" />,
    },
    {
      title: "Property Management",
      desc: "Efficient management of properties for maximum returns.",
      icon: <Briefcase className="w-8 h-8" />,
    },
  ];

  return (
    <section className="py-24 bg-white px-6 md:px-12" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent uppercase tracking-widest mb-4 font-display font-semibold text-xs text-center">Expertise</p>
          <h2 className="text-4xl md:text-5xl font-serif text-primary">Our Core Services</h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-secondary hover:bg-primary hover:text-white group transition-all duration-500 border border-primary/5"
            >
              <div className="mb-6 text-accent group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h3 className="text-xl font-display font-semibold mb-4">{s.title}</h3>
              <p className="text-primary/60 group-hover:text-white/80 transition-colors leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "The Omega Mansion",
      desc: "State-of-the-art luxury residence defined by its striking white architecture and glass facades.",
      img: "input_file_8.png",
      type: "Luxury Residential",
    },
    {
      title: "Trinity Heights (Phase II)",
      desc: "Our flagship multi-level development under construction, featuring expansive glass balconies.",
      img: "input_file_5.png",
      type: "Construction Milestone",
    },
    {
      title: "Royal View Estate",
      desc: "Exclusive gated modern residence with premium finishes and architectural distinction.",
      img: "input_file_7.png",
      type: "Gated Estate",
    },
    {
      title: "The Trinity Duplex",
      desc: "Contemporary semi-detached units with internal parking and minimalist design.",
      img: "input_file_1.png",
      type: "Residential Duplex",
    },
    {
      title: "Sigma Commercial Hub",
      desc: "Modern multi-level building with expansive glass balconies and smart lighting system.",
      img: "input_file_3.png",
      type: "Commercial Hub",
    },
    {
      title: "Urban Terraces",
      desc: "Stylish townhouses featuring high-contrast black and white architecture.",
      img: "input_file_2.png",
      type: "Urban Living",
    },
    {
      title: "Grand Horizon Villa",
      desc: "Sophisticated triple-story villa with minimalist aesthetics and premium stone finishes.",
      img: "input_file_4.png",
      type: "Luxury Home",
    },
    {
      title: "The Ivory Estate",
      desc: "Planned residential community featuring eco-friendly modern smart homes.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=100&w=1200",
      type: "Estate Design",
    },
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <section className="py-24 px-6 md:px-12 bg-secondary" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <p className="text-accent uppercase tracking-widest mb-4 font-display font-semibold text-xs text-gold-gradient">Portfolio</p>
            <h2 className="text-4xl md:text-5xl font-serif text-primary">Recent Projects</h2>
          </div>
          <button 
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 text-primary group font-display text-sm tracking-widest mt-6 md:mt-0 font-bold transition-all hover:text-accent underline decoration-accent/30 underline-offset-8"
          >
            {showAll ? "VIEW LESS" : "VIEW ALL PROJECTS"} <ChevronRight className={`w-4 h-4 transition-transform ${showAll ? "-rotate-90" : "group-hover:translate-x-1"}`} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {visibleProjects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.1 }}
              layout
              className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl bg-white border border-primary/5"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={p.img} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 contrast-[1.15] saturate-[1.1] brightness-[1.05]" 
                />
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className="bg-primary/90 backdrop-blur-sm text-white px-4 py-1.5 text-[0.6rem] font-display uppercase tracking-[0.2em] rounded-full">
                    {p.type}
                  </span>
                </div>
                <div className="absolute top-6 right-6">
                  <span className="bg-accent text-white px-4 py-1.5 text-[0.6rem] font-display uppercase tracking-[0.2em] rounded-full font-bold shadow-lg">
                    AVAILABLE
                  </span>
                </div>
              </div>
              
              <div className="p-8 md:p-10">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-2xl md:text-3xl font-serif text-primary">{p.title}</h4>
                </div>
                <p className="text-primary/60 text-sm leading-relaxed mb-6">
                  {p.desc}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-primary/5">
                  <div className="flex flex-col">
                    <span className="text-[0.6rem] uppercase tracking-widest text-primary/40 font-display font-bold mb-1">Inquiry Details</span>
                    <span className="text-accent font-display text-xs font-bold tracking-widest uppercase">Price & Location at Request</span>
                  </div>
                  <a href="#contact" className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-display text-[0.65rem] font-black uppercase tracking-[0.2em]">
                    Request Quote <ChevronRight className="w-3 h-3 text-accent" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 p-10 bg-primary rounded-[3rem] text-center">
          <p className="text-white/40 text-xs font-display tracking-[0.3em] uppercase mb-4">Investment Opportunity</p>
          <h3 className="text-white text-2xl md:text-3xl font-serif mb-8">Looking for specific details on our current listings?</h3>
          <a href="#contact" className="inline-block bg-accent hover:bg-gold text-white px-10 py-5 rounded-none font-display font-bold uppercase tracking-[0.3em] text-xs transition-all shadow-2xl">
            Inquire for Prices & Locations
          </a>
        </div>
      </div>
    </section>
  );
};
