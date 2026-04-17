import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-[#0a2e1f] pt-32 pb-12 text-[#fdfbf7] relative overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 right-0 w-150 h-150 bg-green-600/10 rounded-full blur-[150px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-32">
          {/* Left Column: Huge Statement */}
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl lg:text-[5rem] font-serif leading-[1.05] mb-8"
            >
              Let's build <br />
              <span className="italic text-green-400">
                something sustainable.
              </span>
            </motion.h2>
            <p className="text-green-50/60 text-lg max-w-md font-light leading-relaxed mb-12">
              Partner with a compliance-first manufacturer dedicated to lowering
              your brand's carbon footprint.
            </p>

            {/* Minimalist Contact Form */}
            <form className="max-w-md space-y-8">
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-transparent placeholder-white/40 transition-colors peer"
                />
                <div className="absolute bottom-0 left-0 w-0 h-px bg-green-400 transition-all duration-500 peer-focus:w-full"></div>
              </div>
              <div className="relative group">
                <input
                  type="email"
                  placeholder="Work Email"
                  className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-white focus:outline-none focus:border-transparent placeholder-white/40 transition-colors peer"
                />
                <div className="absolute bottom-0 left-0 w-0 h-px bg-green-400 transition-all duration-500 peer-focus:w-full"></div>
              </div>
              <button
                type="button"
                className="group flex items-center gap-4 text-white font-bold uppercase tracking-widest text-sm mt-8 hover:text-green-400 transition-colors"
              >
                <span>Send Inquiry</span>
                <span className="bg-white/10 p-3 rounded-full group-hover:bg-green-400/20 group-hover:translate-x-2 transition-all">
                  <ArrowRight size={18} />
                </span>
              </button>
            </form>
          </div>

          {/* Right Column: Office Details */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-end space-y-16">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h5 className="text-green-400 uppercase tracking-[0.2em] text-xs font-bold mb-6">
                Corporate Office
              </h5>
              <div className="space-y-6">
                <div>
                  <p className="font-serif text-xl mb-1 text-white">
                    180/C Sher-e Bangla Road
                  </p>
                  <p className="text-white/50 text-sm font-light">
                    Zigatola, Dhaka-1209
                  </p>
                </div>
                <h5 className="text-green-400 uppercase tracking-[0.2em] text-xs font-bold mb-6">
                Factory Site
              </h5>
                <div>
                  <p className="font-serif text-xl mb-1 text-white">
                    180/C Sher-e Bangla Road
                  </p>
                  <p className="text-white/50 text-sm font-light">
                    Zigatola, Dhaka-1209
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h5 className="text-green-400 uppercase tracking-[0.2em] text-xs font-bold mb-6">
                Direct Contact
              </h5>
              <ul className="space-y-3 text-white/80 font-light text-lg">
                <li>
                  <a
                    href="mailto:info@ecomodabd.com"
                    className="hover:text-green-400 transition-colors"
                  >
                    info@ecomodabd.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+8801811296002​"
                    className="hover:text-green-400 transition-colors"
                  >
                    +880 1811296002​
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs font-light uppercase tracking-wider">
          <p>© 2026 Eco Moda. Built for the future.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
