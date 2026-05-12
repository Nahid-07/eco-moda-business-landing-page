import React from "react";
import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Sparkles } from "lucide-react";

const OurStory = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="py-32 bg-[#fdfbf7]">
      {/* PART 1: The Introduction (Split Screen) */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="flex flex-col justify-center"
          >
            <h2 className="text-xs font-bold tracking-[0.2em] text-green-700 uppercase mb-6">
              About Eco Moda
            </h2>
            <h3 className="text-5xl md:text-6xl font-serif text-[#0a2e1f] leading-[1.1] mb-8">
              Fashion with a <br />
              <span className="italic text-green-600">conscience.</span>
            </h3>
            <div className="space-y-6 text-lg text-slate-600 font-light leading-relaxed">
              <p className="text-2xl text-[#0a2e1f] font-medium leading-snug">
                At Eco Moda, we believe that style should never come at the cost
                of the planet.
              </p>
              <p>
                As a premier cotton bag manufacturer, we bridge the gap between
                high-fashion aesthetics and ecological responsibility. We don’t
                just produce bags; we craft sustainable solutions for a
                conscious world.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1 }}
            className="w-full h-125 lg:h-162.5 rounded-4xl overflow-hidden shadow-sm border border-gray-100"
          >
            <img
              src="./assets/factory_artisan.webp"
              alt="Eco Moda Production"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* PART 2: The Statement Banner (Full Width Block) */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="bg-[#0a2e1f] rounded-[2.5rem] p-12 md:p-20 text-center shadow-2xl"
        >
          <h4 className="text-green-400 font-serif text-3xl md:text-4xl mb-8 tracking-wide">
            Eco Moda Craft
          </h4>
          <p className="text-xl md:text-2xl lg:text-3xl text-green-50 italic font-serif leading-relaxed font-light max-w-4xl mx-auto">
            "Environmental concern is our foundation, but fashion is our
            language. Every bag produced in our factory is designed to be as
            durable as it is beautiful. From sophisticated retail collections to
            functional everyday carries, our bags prove that ecological and
            elegant belong in the same sentence."
          </p>
        </motion.div>
      </div>

      {/* PART 3: The Pillars (3-Column Grid) */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h4 className="text-4xl md:text-5xl font-serif text-[#0a2e1f]">
            Why Partner With Us?
          </h4>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            variants={fadeUp}
            className="bg-white p-10 rounded-4xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="bg-green-50 text-green-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-8">
              <Leaf size={28} />
            </div>
            <strong className="text-[#0a2e1f] text-lg block mb-4">
              Eco-Centric Manufacturing
            </strong>
            <p className="text-slate-600 font-light leading-relaxed">
              Our factory is dedicated to reducing waste and promoting ethical
              production.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            variants={fadeUp}
            className="bg-white p-10 rounded-4xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="bg-green-50 text-green-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-8">
              <ShieldCheck size={28} />
            </div>
            <strong className="text-[#0a2e1f] text-lg block mb-4">
              Traceable Quality
            </strong>
            <p className="text-slate-600 font-light leading-relaxed">
              By using BCI and recycled fibers, we provide our clients with
              transparency and a story they can be proud to share.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            variants={fadeUp}
            className="bg-white p-10 rounded-4xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="bg-green-50 text-green-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-8">
              <Sparkles size={28} />
            </div>
            <strong className="text-[#0a2e1f] text-lg block mb-4">
              Design-Driven
            </strong>
            <p className="text-slate-600 font-light leading-relaxed">
              We transform raw, sustainable cotton into trend-setting
              accessories that meet global fashion standards.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
