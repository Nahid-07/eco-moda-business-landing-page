import React from 'react';
import { motion } from 'framer-motion';

const OurStory = () => {
  return (
    <section id="about" className="py-32 bg-[#fdfbf7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Editorial Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: -30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-4/5 rounded-4xl overflow-hidden shadow-2xl">
              <img 
                src="https://placehold.co/800x1000/e2e8f0/0a2e1f?text=Factory+Artisan" 
                alt="Our Story" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Floating Decorative Element */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-green-50 rounded-full border border-green-100 flex items-center justify-center animate-[spin_20s_linear_infinite]">
               <span className="text-xs font-bold uppercase tracking-widest text-green-800 text-center">Est. 2026<br/>Dhaka</span>
            </div>
          </motion.div>

          {/* Right: Typography */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center lg:pl-10"
          >
            <h2 className="text-sm font-bold tracking-[0.2em] text-green-700 uppercase mb-6">
              Our Story
            </h2>
            
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#0a2e1f] leading-[1.1] mb-10">
              Transforming waste into <br className="hidden md:block"/>
              <span className="italic text-green-600">brand-new accessories.</span>
            </h3>
            
            <div className="space-y-6 text-lg text-slate-600 font-light leading-relaxed">
              <p>
                Producing yarns, fabrics, and garments requires a tremendous amount of resources, creating catastrophic volumes of textile waste in the process. We saw an opportunity to rewrite the narrative.
              </p>
              <p>
                Operating from a fully compliant, <strong className="font-medium text-[#0a2e1f]">55,000 sq ft production facility</strong>, we have scaled our vision. With a capacity of 1 million bags per month, we partner with world-class brands to aggressively reduce their carbon footprint.
              </p>
            </div>

            <button className="mt-12 group flex items-center gap-4 text-[#0a2e1f] font-bold uppercase tracking-widest text-sm hover:text-green-700 transition-colors w-fit">
              <span className="border-b border-[#0a2e1f] group-hover:border-green-700 pb-1 transition-colors">Read Full Mission</span>
              <span>→</span>
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default OurStory;