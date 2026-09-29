import React from "react";
import { motion } from "framer-motion";
import { QrCode } from "lucide-react";

const Certifications = () => {
  return (
    <section id="compliance" className="py-24 bg-[#fdfbf7]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#008294] mb-4">
              Global Accreditations
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-[#0a2e1f] leading-tight">
              International Standards <br className="hidden md:block" />
              <span className="italic text-[#6EC2D8]">
                & Verified Compliance
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Main Certification Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="border border-[#0a2e1f]/20 rounded-[2.5rem] bg-white p-10 md:p-16 shadow-sm hover:shadow-xl transition-shadow duration-500 mb-8"
        >
          {/* Internal Title */}
          <h3 className="text-3xl md:text-4xl font-bold text-[#2d5c4b] text-center mb-16 tracking-tight">
            Sustainability & Compliance
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {/* Left Column: GRS */}
            <div className="flex flex-col items-center px-4 pt-8 md:pt-0">
              <h4 className="text-lg font-bold text-[#2d5c4b] mb-4">
                GRS Certified
              </h4>
              <p className="text-sm font-semibold text-[#2d5c4b] mb-6">
                Scope Certificate Number USB-00345411-GRS-2606
              </p>
              <p className="text-sm font-medium text-[#2d5c4b] leading-relaxed max-w-xs mx-auto mb-10">
                Global Recycled Standard verifies{" "}
                <br className="hidden md:block" />
                recycled material content and chain of custody.
              </p>

              {/* GRS Logo */}
              <div className="h-32 flex items-center justify-center mb-4">
                <img
                  src="/assets/grsLogo.png"
                  alt="Global Recycled Standard"
                  className="max-h-full object-contain"
                />
              </div>

              <p className="text-xs font-bold text-[#2d5c4b]">
                Certified by USB Cert.
                <br />
                USB 011180
              </p>
            </div>

            {/* Right Column: SEDEX */}
            <div className="flex flex-col items-center px-4 pt-16 md:pt-0">
              <h4 className="text-lg font-bold text-[#2d5c4b] mb-4">
                SEDEX Member
              </h4>
              <p className="text-sm font-semibold text-[#2d5c4b] mb-6">
                SMETA Audit Reference: ZAA600208705
              </p>
              <p className="text-sm font-semibold text-[#2d5c4b] mb-10">
                Last Audit Date: June 3, 2026
              </p>

              {/* SEDEX Logo */}
              <div className="h-28 flex items-center justify-center mt-auto">
                <img
                  src="/assets/sedex.png"
                  alt="Sedex Member"
                  className="max-h-full object-contain"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* MODERN VERTICAL AWARE BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="relative overflow-hidden border border-[#0a2e1f]/10 rounded-[2.5rem] bg-white p-12 md:p-20 flex flex-col items-center justify-center text-center gap-12 hover:shadow-2xl hover:shadow-[#0a2e1f]/5 transition-all duration-700 group"
        >
          {/* Subtle Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-[#008294]/04 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>

          {/* Large AWARE Logo */}
          <div className="relative z-10 flex items-center justify-center h-24 md:h-32 w-full max-w-lg">
            <img
              src="/assets/aware-logo.jpg"
              alt="AWARE Member"
              className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>

         

          {/* Tech-Focused Text Content */}
          <div className="relative z-10 max-w-4xl flex flex-col items-center">
            <p className="text-[#2d5c4b] text-xl md:text-2xl font-serif leading-relaxed md:leading-normal">
              <strong className="font-bold text-[#0a2e1f]">Eco Moda</strong>{" "}
              partners with AWARE<sup>™️</sup> to provide fully tokenized,
              blockchain-verified Digital Product Passports for all our fabric
              products.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
