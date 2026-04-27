import { motion } from "framer-motion";

const ImpactStats = () => {
  const stats = [
    { value: "7.5kg", label: "of CO2 Emisssions (96.3%)" },
    { value: "2,626L", label: "of Fresh Water (99.8%)" },
    { value: "6.82m²", label: "of Land Usage (99.7%)" },
    { value: "7.1kg", label: "of Ecotoxicity (82.7%)" },
  ];

  return (
    <section className="py-24 bg-[#0a2e1f] text-[#fdfbf7] relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 bg-green-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h2 className="text-2xl md:text-4xl font-serif leading-relaxed text-green-50">
            For every 1kg of bag produced using our{" "}
            <span className="italic text-green-400 font-medium">
              70% Recycled Cotton
            </span>{" "}
            blend, we save up to:
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="text-5xl md:text-7xl font-serif text-white mb-4 group-hover:scale-110 transition-transform duration-500 ease-out">
                {stat.value}
              </div>
              <div className="h-px w-12 bg-green-500/50 mb-4 group-hover:w-24 transition-all duration-500"></div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-green-300">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="max-w-4xl mx-auto text-xs text-green-100/50 leading-relaxed text-center border-t border-white/10 pt-8"
        >
          <p className="uppercase tracking-widest mb-2 text-green-100/80">
            Source: MADE2FLOW Environment Impact Assessment
          </p>
          <p>
            *The item was compared to the equivalent yarn in the most commonly
            used composition produced in the same country—recycle cotton
            compared to conventional cotton / recycle polyester to virgin
            ployester in an open loop process.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactStats;
