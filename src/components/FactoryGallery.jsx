import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

const FactoryGallery = () => {
  const [modalIndex, setModalIndex] = useState(null);

  // We add 'span' classes to create the asymmetrical Bento Grid
  const galleryItems = [
    {
      title: "Precision Cutting",
      img: "https://placehold.co/1200x800/e2e8f0/0a2e1f?text=Cutting",
      span: "md:col-span-2 md:row-span-2 h-[400px] md:h-auto",
    },
    {
      title: "Master Sewing",
      img: "https://placehold.co/800x600/e2e8f0/0a2e1f?text=Sewing",
      span: "md:col-span-2 md:row-span-1 h-[300px]",
    },
    {
      title: "Quality Control",
      img: "https://placehold.co/800x600/e2e8f0/0a2e1f?text=Quality",
      span: "md:col-span-1 md:row-span-1 h-[300px]",
    },
    {
      title: "Finishing",
      img: "https://placehold.co/800x600/e2e8f0/0a2e1f?text=Finishing",
      span: "md:col-span-1 md:row-span-1 h-[300px]",
    },
    {
      title: "Happy Workforce",
      img: "https://placehold.co/1200x600/e2e8f0/0a2e1f?text=Workforce",
      span: "md:col-span-4 md:row-span-1 h-[400px]",
    },
  ];

  const modalNext = (e) => {
    e?.stopPropagation();
    setModalIndex((prev) => (prev + 1) % galleryItems.length);
  };
  const modalPrev = (e) => {
    e?.stopPropagation();
    setModalIndex(
      (prev) => (prev - 1 + galleryItems.length) % galleryItems.length,
    );
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (modalIndex === null) return;
      if (e.key === "Escape") setModalIndex(null);
      if (e.key === "ArrowRight") modalNext();
      if (e.key === "ArrowLeft") modalPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalIndex]);

  return (
    <section id="factory" className="py-32 bg-[#fdfbf7] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-green-700 mb-4">
              Infrastructure
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif text-[#0a2e1f]">
              Where vision <br /> meets precision.
            </h3>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-500 text-xl max-w-sm text-right hidden md:block"
          >
            Take a look inside our 3500 sq. ft.​ compliance-first manufacturing
            facility.
          </motion.p>
        </div>

        {/* The Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-auto">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onClick={() => setModalIndex(index)}
              className={`relative group overflow-hidden rounded-4xl cursor-pointer bg-gray-100 ${item.span}`}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Luxury Gradient Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-[#0a2e1f]/90 via-[#0a2e1f]/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>

              {/* Hover Icon */}
              <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <Maximize2 size={20} />
              </div>

              {/* Title Slide-Up */}
              <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-2xl md:text-3xl font-serif">
                  {item.title}
                </h3>
                <div className="h-px w-0 bg-green-400 mt-4 group-hover:w-12 transition-all duration-500 ease-out"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* LUXURY MODAL */}
      <AnimatePresence>
        {modalIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-2000 bg-[#0a2e1f]/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setModalIndex(null)}
          >
            <button
              onClick={() => setModalIndex(null)}
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-4 rounded-full z-2100 transition-colors active:scale-90 border border-white/10"
            >
              <X size={24} />
            </button>

            <button
              onClick={modalPrev}
              className="absolute left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white hidden md:block z-2100 transition-colors"
            >
              <ChevronLeft size={48} />
            </button>
            <button
              onClick={modalNext}
              className="absolute right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white hidden md:block z-2100 transition-colors"
            >
              <ChevronRight size={48} />
            </button>

            <motion.div
              key={modalIndex}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ ease: "easeOut", duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full flex flex-col items-center"
            >
              <img
                src={galleryItems[modalIndex].img}
                alt="Factory Large"
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
              />
              <div className="mt-8 text-center">
                <h3 className="text-white text-3xl font-serif">
                  {galleryItems[modalIndex].title}
                </h3>
                <p className="text-green-400 uppercase tracking-[0.2em] text-xs font-bold mt-3">
                  {modalIndex + 1} / {galleryItems.length}
                </p>
              </div>

              <div className="flex gap-10 mt-8 md:hidden">
                <button
                  onClick={modalPrev}
                  className="text-white bg-white/10 border border-white/20 p-4 rounded-full"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={modalNext}
                  className="text-white bg-white/10 border border-white/20 p-4 rounded-full"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FactoryGallery;
