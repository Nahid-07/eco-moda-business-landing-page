import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate()
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 px-6 lg:px-12 flex flex-col justify-center overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-green-900/5 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-green-200 bg-green-50 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-green-800">
              Sustainable Manufacturing
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-serif font-medium leading-[1.05] text-[#0a2e1f] mb-8">
            Redefining the <br />
            <span className="italic text-green-700">future</span> of carry.
          </h1>

          <p className="text-lg md:text-xl text-slate-500 font-light max-w-xl mb-12 leading-relaxed">
            We turn global textile waste into high-quality, eco-friendly
            accessories. Preserving the ecosystem for the next generation
            without compromising on luxury.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          
              <button onClick={() => navigate("/products")} className="bg-[#0a2e1f] text-white px-10 py-4 rounded-full font-medium hover:bg-green-800 transition-all hover:shadow-xl hover:-translate-y-1 text-center">
                Explore Collection
              </button>
           
            {/* <button className="bg-white text-[#0a2e1f] border border-slate-200 px-10 py-4 rounded-full font-medium hover:border-green-700 transition-all text-center">
              Watch Video
            </button> */}
          </div>
        </motion.div>

        {/* Right Image Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="lg:col-span-5 relative h-125 lg:h-175 w-full"
        >
          <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-2xl">
            <img
              src="./assets/luxury_jute_bag_typo.webp"
              alt="Premium Jute Bag"
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Floating Stat Card */}
          {/* <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute bottom-10 -left-6 md:-left-12 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/50"
          >
            <p className="text-4xl font-serif font-bold text-[#0a2e1f]">150k</p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
              Monthly Capacity
            </p>
          </motion.div> */}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
