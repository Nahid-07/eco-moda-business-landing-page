import React from 'react';
import { motion } from 'framer-motion';

const OurJourney = () => {
  // Timeline data array to keep the code clean
  const milestones = [
    { id: 1, date: '[Jan-26]', text: 'Company\nFounded' },
    { id: 2, date: '[Year]', text: 'First International\nExport' },
    { id: 3, date: '[Year]', text: 'Eco Material\nTransition' },
    { id: 4, date: '[Year]', text: '[Key\nMilestone]' },
    { id: 5, date: '[Year]', text: 'Present\nCapacity Achieved' },
  ];

  // Framer Motion variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const lineAnimation = {
    hidden: { width: "0%" },
    visible: { width: "100%", transition: { duration: 1.5, ease: "easeInOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.5 }
    }
  };

  return (
    <section className="w-full bg-[#f8f7f2] font-sans pb-12 pt-8">
      {/* Top Green Header Bar */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
        variants={fadeIn}
        className="w-full py-5 px-8 md:px-16"
      >
        <h2 className="text-3xl text-center md:text-4xl font-bold tracking-wide">
          OUR JOURNEY
        </h2>
      </motion.div>

      {/* Subheading */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="mt-16 mb-20 px-4"
      >
        <p className="text-center text-xl md:text-2xl text-[#658b68] italic font-serif">
          Building a sustainable future — one bag at a time.
        </p>
      </motion.div>

      {/* Timeline Container */}
      <div className="max-w-6xl mx-auto px-4 overflow-x-auto pb-8">
        <div className="min-w-200 relative py-12">
          
          {/* Continuous Tan Horizontal Line */}
          <div className="absolute top-1/2 left-0 h-0.75 w-full -translate-y-1/2 z-0 bg-gray-200">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.8 }}
              variants={lineAnimation}
              className="h-full bg-[#c1a783]"
            />
          </div>

          {/* Timeline Milestones */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={staggerContainer}
            className="flex justify-between items-center relative z-10 px-4"
          >
            {milestones.map((item) => (
              <motion.div key={item.id} variants={fadeIn} className="flex flex-col items-center w-40 text-center relative">
                {/* Date */}
                <div className="mb-10 font-bold text-[#2a4531] text-lg">
                  {item.date}
                </div>
                
                {/* Diagonal Tick Mark */}
                <div className="absolute top-1/2 left-1/2 w-px h-12 bg-gray-600 -translate-x-1/2 -translate-y-1/2 rotate-45" />
                
                {/* Description */}
                <div className="mt-10 text-sm text-gray-800 whitespace-pre-line font-medium">
                  {item.text}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurJourney;