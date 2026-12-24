import { motion } from "framer-motion";
import { QrCode } from "lucide-react";

const Certifications = () => {
  return (
    <section id="compliance" className="py-24 bg-[#fdfbf7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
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

        {/* 3-Column Certification Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="border border-[#0a2e1f]/20 rounded-[2.5rem] bg-white p-10 lg:p-16 shadow-sm hover:shadow-xl transition-shadow duration-500"
        >
          {/* Internal Title */}
          <h3 className="text-3xl md:text-4xl font-bold text-[#2d5c4b] text-center mb-16 tracking-tight">
            Sustainability & Compliance
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
            {/* Column 1: GRS */}
            <div className="flex flex-col items-center px-4 pt-8 lg:pt-0">
              <h4 className="text-lg font-bold text-[#2d5c4b] mb-4">
                GRS Certified
              </h4>
              <p className="text-sm font-semibold text-[#2d5c4b] mb-6">
                Scope Certificate Number USB-00345411-GRS-2606
              </p>
              <p className="text-sm font-medium text-[#2d5c4b] leading-relaxed max-w-62.5 mx-auto mb-10">
                Global Recycled Standard verifies recycled material content and
                chain of custody.
              </p>

              <div className="h-28 flex items-center justify-center mt-auto mb-4">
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

            {/* Column 2: SEDEX */}
            <div className="flex flex-col items-center px-4 pt-16 lg:pt-0">
              <h4 className="text-lg font-bold text-[#2d5c4b] mb-4">
                SEDEX Member
              </h4>
              <p className="text-sm font-semibold text-[#2d5c4b] mb-6">
                SMETA Audit Reference: ZAA600208705
              </p>
              <p className="text-sm font-semibold text-[#2d5c4b] mb-10">
                Last Audit Date: June 3, 2026
              </p>

              <div className="h-28 flex items-center justify-center mt-auto mb-8">
                <img
                  src="/assets/sedex.png"
                  alt="Sedex Member"
                  className="max-h-full object-contain"
                />
              </div>
            </div>

            {/* Column 3: AWARE (NEW) */}
            <div className="flex flex-col items-center px-4 pt-16 lg:pt-0">
              <h4 className="text-lg font-bold text-[#2d5c4b] mb-4">
                AWARE<sup>™️</sup> Partner
              </h4>

              {/* Tech Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#008294]/5 border border-[#008294]/20 mb-5 text-[#008294]">
                <QrCode size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Digital Product Passport
                </span>
              </div>

              <p className="text-sm font-medium text-[#2d5c4b] leading-relaxed max-w-62.5 mx-auto mb-10">
                Eco Moda partners with AWARE<sup>™️</sup> to provide fully
                tokenized, blockchain-verified traceability for all our fabric
                products.
              </p>

              <div className="h-28 flex items-center justify-center w-full px-6 mt-auto mb-8">
                <img
                  src="/assets/aware-logo.jpg"
                  alt="AWARE Blockchain Verified"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
