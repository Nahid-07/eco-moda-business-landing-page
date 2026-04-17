import React from 'react';
import { motion } from 'framer-motion';
import { Droplet, Leaf, Trash2 } from 'lucide-react';

const MarketProblem = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-[#fdfbf7]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-green-700 mb-4">The Challenge</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-[#0a2e1f]">Why we exist.</h3>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-slate-500 max-w-md">
            The textile industry is one of the most resource-intensive sectors globally. We are changing the math.
          </motion.p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Box 1: Large Span */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="md:col-span-2 bg-[#0a2e1f] rounded-4xl p-10 md:p-12 flex flex-col justify-between text-white relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 group-hover:bg-green-500/20 transition-colors duration-500"></div>
            <Trash2 size={40} className="text-green-400 mb-6 relative z-10" />
            <div className="relative z-10">
              <h4 className="text-2xl md:text-4xl font-serif mb-4">20% of all fabric produced turns into waste.</h4>
              <p className="text-gray-300 font-light max-w-lg">
                This waste is traditionally discarded or burned. We intercept it, creating a closed-loop system for high-quality accessories.
              </p>
            </div>
          </motion.div>

          {/* Box 2: Tall Stat */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: 0.1 }}
            className="md:col-span-1 md:row-span-2 bg-white rounded-4xl p-10 flex flex-col justify-center items-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <Droplet size={48} strokeWidth={1.5} className="text-blue-500 mb-8" />
            <h4 className="text-6xl font-serif text-[#0a2e1f] mb-4">99.8%</h4>
            <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Water Saved</p>
            <p className="text-slate-600 font-light leading-relaxed">
              Compared to virgin cotton processing, our recycled blends eliminate the massive water footprint of traditional dyeing.
            </p>
          </motion.div>

          {/* Box 3: Wide Impact */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="md:col-span-2 bg-green-50 rounded-4xl p-10 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border border-green-100"
          >
            <div>
              <Leaf size={40} className="text-green-600 mb-6" />
              <h4 className="text-2xl font-bold text-[#0a2e1f] mb-3">Resource Dependency</h4>
              <p className="text-slate-600 font-light max-w-sm">
                Cotton is renewable, but extremely fertilizer-intensive. We break the cycle.
              </p>
            </div>
            <div className="w-full md:w-1/3 h-full min-h-30 rounded-2xl bg-cover bg-center" style={{ backgroundImage: "url('https://placehold.co/400x300/c1d8c6/0a2e1f?text=Eco+Material')" }}></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MarketProblem;