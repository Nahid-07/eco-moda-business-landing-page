import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import CBG from '../assets/cbg.jpg'

const FactoryGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(null);

  const galleryItems = [
    {
      title: "Cutting",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Cutting+Large",
    },
    {
      title: "Sewing",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Sewing+Large",
    },
    {
      title: "Finishing",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Finishing+Large",
    },
    {
      title: "Ironing",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Ironing+Large",
    },
    {
      title: "Quality Control",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Quality+Control+Large",
    },
    {
      title: "Packaging",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Packaging+Large",
    },
    {
      title: "Sample Section",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Sample+Section+Large",
    },
    {
      title: "Child Care Room",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Child+Care+Large",
    },
    {
      title: "Doctor's Chamber",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Medical+Large",
    },
    {
      title: "Happy Workforce",
      img: "https://placehold.co/1200x800/e2e8f0/64748b?text=Workforce+Large",
    },
  ];

  const handleNext = (e) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    setCurrentIndex(
      (prev) => (prev - 1 + galleryItems.length) % galleryItems.length,
    );
  };

  const handleClose = (e) => {
    e?.stopPropagation();
    setCurrentIndex(null);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (currentIndex === null) return;
      if (e.key === "Escape") setCurrentIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  return (
    <section
      id="factory"
      className="relative py-24 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          `url(${CBG})`,
      }}
    >
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Our Factory
          </h2>
          <p className="text-sm md:text-base text-green-400 uppercase tracking-widest font-semibold">
            Bag Production Facility | Aus Bangla Jutex Ltd.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              onClick={() => setCurrentIndex(index)}
              className="relative group overflow-hidden rounded-lg cursor-pointer bg-gray-900 h-64 border border-gray-800 shadow-lg"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
              <div className="absolute bottom-0 left-0 w-full p-5">
                <h3 className="text-white font-bold text-lg">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {currentIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-1000 bg-black/95 flex items-center justify-center p-4 md:p-10"
            onClick={handleClose}
          >
            {/* Improved Mobile Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 md:top-10 md:right-10 text-white bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full z-1100 border border-white/20 transition-all active:scale-90"
              aria-label="Close Modal"
            >
              <X size={32} />
            </button>

            <button
              onClick={handlePrev}
              className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2 md:p-4 z-1100 hidden sm:block"
            >
              <ChevronLeft size={48} />
            </button>

            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center justify-center"
            >
              <img
                src={galleryItems[currentIndex].img}
                alt={galleryItems[currentIndex].title}
                className="max-w-full max-h-[70vh] md:max-h-[80vh] object-contain rounded-lg"
              />
              <div className="mt-6 text-center">
                <h3 className="text-white text-xl md:text-2xl font-bold">
                  {galleryItems[currentIndex].title}
                </h3>
                <p className="text-green-400 mt-2 text-xs md:text-sm uppercase tracking-widest">
                  {currentIndex + 1} / {galleryItems.length}
                </p>
              </div>

              {/* Mobile-only Navigation Buttons (Visible under the image) */}
              <div className="flex gap-10 mt-6 sm:hidden">
                <button
                  onClick={handlePrev}
                  className="text-white bg-white/10 p-3 rounded-full"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={handleNext}
                  className="text-white bg-white/10 p-3 rounded-full"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </motion.div>

            <button
              onClick={handleNext}
              className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2 md:p-4 z-1100 hidden sm:block"
            >
              <ChevronRight size={48} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FactoryGallery;
