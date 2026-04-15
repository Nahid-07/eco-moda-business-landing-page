import { motion } from 'framer-motion';
import { Droplet, Leaf, Trash2 } from 'lucide-react';
import MarketProblemBG from '../assets/marketProblembg.jpeg'

const MarketProblem = () => {
  const problems = [
    {
      id: 1,
      title: "Environmental Impact",
      description: "The process of converting raw cotton into yarns, fabrics & garments requires even more water. Dyestuffs & chemicals deplete & pollute the limited fresh water around production facilities, & are a major contributor to CO2 emissions.",
      icon: Droplet,
    },
    {
      id: 2,
      title: "Material Dependency",
      description: "Textile production today is one of the most environmentally detrimental industries in the world. Cotton is a major raw material. It is natural & renewable, but due to large quantities of fertilizers, pesticides, & water needed for its cultivation, it is an extremely resource intensive crop.",
      icon: Leaf,
    },
    {
      id: 3,
      title: "Fabric Waste",
      description: "When a garment is produced, approximately 20% of fabric used turns into waste. This waste is traditionally discarded, burned, exported, or down-cycled into low quality fabrics, insulation & padding materials.",
      icon: Trash2,
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section 
      id="market-problem" 
      className="relative py-24 bg-cover bg-center"
      // Replace this URL with the actual background image from your client
      style={{ backgroundImage: `url(${MarketProblemBG})` }}
    >
      {/* Dark Overlay to make the text readable */}
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-white mb-4">
            Market Problem
          </motion.h2>
          <motion.div variants={itemVariants} className="w-24 h-1 bg-green-500 mx-auto rounded-full"></motion.div>
        </motion.div>

        {/* Grid Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {problems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={item.id} 
                variants={itemVariants}
                // Changed to bg-transparent and flex-row (side-by-side)
                className="bg-transparent flex flex-col sm:flex-row gap-6 group"
              >
                {/* Side 1: Icon */}
                <div className="shrink-0">
                  <div className="w-16 h-16 rounded-full border-2 border-green-600/50 flex items-center justify-center group-hover:border-green-500 group-hover:bg-green-500/10 transition-colors duration-300">
                    <Icon className="text-green-500" size={28} />
                  </div>
                </div>

                {/* Side 2: Text Content */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default MarketProblem;