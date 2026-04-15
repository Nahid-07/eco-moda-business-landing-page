import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Clock, Globe2, Recycle } from 'lucide-react';

const KeyStrengths = () => {
  // Data array for the cards to keep the JSX clean
  const strengths = [
    {
      id: 1,
      title: "Eco-First Materials",
      text: "Organic cotton · Jute ·\nRecycled Cotton · Natural Canvas",
      icon: Leaf,
    },
    {
      id: 2,
      title: "Fast Development Cycle",
      text: "Sample lead time: 3–7 days\nIn-house product development team",
      icon: Clock,
    },
    {
      id: 3,
      title: "Global Supply Chain",
      text: "Sourcing offices in Dhaka, China.\nDirect & traceable procurement",
      icon: Globe2,
    },
    {
      id: 4,
      title: "Strong Backward Linkage",
      text: "In-house fabric, printing &\nembroidery via sister concerns",
      icon: Recycle,
    }
  ];

  // Framer Motion animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariant = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section className="w-full bg-[#f8f7f2] font-sans pb-20 pt-8">
      {/* Top Green Header Bar */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
        variants={fadeIn}
        className="w-full py-5 px-8 md:px-16"
      >
        <h2 className="text-center text-3xl md:text-4xl font-bold tracking-wide">
          OUR KEY STRENGTHS
        </h2>
      </motion.div>

      {/* Cards Grid Container */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 mt-16">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
        >
          {strengths.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={item.id}
                variants={cardVariant}
                whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(0,0,0,0.05)" }}
                className="bg-[#f2efe9] border-l-16px border-[#2a4531] p-8 md:p-10 shadow-sm flex flex-col"
              >
                {/* Icon and Title */}
                <div className="flex items-center gap-5 mb-6">
                  <div className="bg-[#2a4531] p-3 rounded-full text-white">
                    <Icon size={28} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-[#2a4531] text-xl md:text-2xl font-bold tracking-wide">
                    {item.title}
                  </h3>
                </div>
                
                {/* Description Text */}
                <p className="text-gray-800 text-base md:text-lg whitespace-pre-line leading-relaxed ml-18">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default KeyStrengths;