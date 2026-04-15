import React from 'react';
import { motion } from 'framer-motion';

const ImpactStats = () => {
  const stats = [
    { value: "7.5kg", label: "of CO2 (96.3%)" },
    { value: "2,626L", label: "of water (99.8%)" },
    { value: "6.82m²", label: "of land used (99.7%)" },
    { value: "7.1kg", label: "of terrestrial ecotoxicity (82.7%)" },
  ];

  return (
    <section className="py-20 bg-[#031102] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-light leading-relaxed">
            1 kg of bag consisting <span className="font-bold">70% Recycle Cotton & 30% Recycle Polyester</span> saves up to:
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-center">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl border border-white/10"
            >
              <span className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </span>
              <span className="text-gray-300 text-sm md:text-base">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-5xl mx-auto text-xs md:text-sm text-gray-400 leading-relaxed text-center"
        >
          <p className="mb-2 font-semibold text-gray-300">Source: MADE2FLOW Environment Impact Assessment</p>
          <p>
            "The item was compared to the equivalent yarn in the most commonly used composition produced in the same country-recycle cotton compared to conventional cotton / recycle polyester to virgin ployester / ecovero viscose to conventional viscose in an open loop process. The processes and transportation used were based on the most commonly used in the industry and in Bangladesh."
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default ImpactStats;