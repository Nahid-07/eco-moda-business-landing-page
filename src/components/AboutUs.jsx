import React from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
  // Framer Motion animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section className="w-full bg-[#f8f7f2] font-sans pb-16">
      {/* Top Green Header Bar */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
        variants={fadeIn}
        className="w-full text-center py-5 px-8 md:px-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold tracking-wide">
          ABOUT US
        </h2>
      </motion.div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto mt-10 relative flex">
        {/* Left Tan Accent Bar */}
        <div className="hidden md:block w-4 bg-[#c1a783] absolute left-0 top-0 h-full"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full px-6 md:pl-16 md:pr-10">
          
          {/* Left Column: Factory Images */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="flex flex-col gap-4"
          >
            <motion.img 
              variants={fadeIn}
              // Replace this src with your actual top image path
              src="https://placehold.co/800x450/e2e8f0/64748b?text=Factory+Floor+Image+1" 
              alt="Factory Floor Sewing" 
              className="w-full h-64 md:h-72 object-cover border-b-2 border-dashed border-gray-300 pb-4"
            />
            <motion.img 
              variants={fadeIn}
              // Replace this src with your actual bottom image path
              src="https://placehold.co/800x450/e2e8f0/64748b?text=Factory+Floor+Image+2" 
              alt="Factory Workers Sorting" 
              className="w-full h-64 md:h-72 object-cover"
            />
          </motion.div>

          {/* Right Column: Information */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="flex flex-col pt-2"
          >
            {/* Dark Green Box */}
            <motion.div 
              variants={fadeIn}
              className="bg-[#2a4531] py-12 px-6 flex items-center justify-center mb-10 shadow-sm"
            >
              <h3 className="text-white text-3xl font-bold tracking-widest text-center">
                WHO WE ARE
              </h3>
            </motion.div>

            {/* List Items */}
            <div className="flex flex-col gap-8 px-2">
              <motion.div variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 sm:gap-6">
                <p className="text-[#658b68] font-bold text-sm tracking-widest uppercase">Founded</p>
                <p className="text-gray-800 text-base">[2026] · [Dhaka, Bangladesh]</p>
              </motion.div>

              <motion.div variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 sm:gap-6">
                <p className="text-[#658b68] font-bold text-sm tracking-widest uppercase">Core Business</p>
                <p className="text-gray-800 text-base leading-relaxed">
                  Eco-friendly bag manufacturing for global fashion & retail brands
                </p>
              </motion.div>

              <motion.div variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 sm:gap-6">
                <p className="text-[#658b68] font-bold text-sm tracking-widest uppercase">Mission</p>
                <p className="text-gray-800 text-base leading-relaxed">
                  To deliver sustainable, design-forward bag solutions at competitive prices for world-class brands.
                </p>
              </motion.div>

              <motion.div variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 sm:gap-6">
                <p className="text-[#658b68] font-bold text-sm tracking-widest uppercase">Speciality</p>
                <p className="text-gray-800 text-base leading-relaxed">
                  Organic cotton · Jute · Recycled Cotton · Canvas
                </p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;