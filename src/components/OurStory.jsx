import { motion } from "framer-motion";
import OurstoryBG from "../assets/historybg.jpg";

const OurStory = () => {
  return (
    <section
      id="about-us"
      className="relative py-24 lg:py-32 bg-cover bg-center"
      // Replace this URL with the actual background image from your client
      style={{ backgroundImage: `url(${OurstoryBG})` }}
    >
      {/* Dark Overlay to make the white text readable */}
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column: Heading and Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-0.5 bg-green-500"></div>
              <h2 className="text-sm font-bold tracking-widest text-green-500 uppercase">
                Our Story
              </h2>
            </div>

            <h3 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-tight">
              To deliver sustainable, design-forward bag solutions at
              competitive prices for{" "}
              <span className="text-green-400 font-bold">
                {" "}
                world-class brands.​
              </span>
            </h3>
          </motion.div>

          {/* Right Column: Detailed Paragraphs */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center space-y-6 text-gray-300 text-lg md:text-xl leading-relaxed font-light border-l border-gray-700 pl-6 lg:pl-10"
          >
            <p>
              Textile production today is one of the most environmentally
              detrimental industries in the world. Producing yarns, fabrics and
              garments requires tremendous amount of resources, and creates a
              lot of textile waste in the process.
            </p>

            <p>
              Eco Moda with a fully compliant production facility that
              spans over an area of{" "}
              <span className="text-white font-medium">3500 sq. ft.</span> and with
              a production capacity of{" "}
              <span className="text-white font-medium">
                1,50,000 pcs bags per month
              </span>{" "}
              is working towards reducing your carbon footprint, to preserve the
              eco system for the future generation.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
