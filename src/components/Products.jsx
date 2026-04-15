import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import ProductBG from "../assets/productbg.jpg";

const Products = () => {
  const carouselRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [modalIndex, setModalIndex] = useState(null);

  const products = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    img: `https://placehold.co/800x1000/f8f7f2/64748b?text=Jute+Bag+${i + 1}`,
  }));

  // Slider Logic
  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 340;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Auto-play Logic
  useEffect(() => {
    let interval;
    if (!isPaused && modalIndex === null) {
      interval = setInterval(() => {
        if (carouselRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
          } else {
            carouselRef.current.scrollBy({ left: 340, behavior: "smooth" });
          }
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPaused, modalIndex]);

  // Modal Navigation
  const modalNext = (e) => {
    e?.stopPropagation();
    setModalIndex((prev) => (prev + 1) % products.length);
  };
  const modalPrev = (e) => {
    e?.stopPropagation();
    setModalIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <section
      id="products"
      className="relative py-24 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${ProductBG})` }}
    >
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Products
          </h2>
          <p className="text-lg text-gray-400">
            Designed with passion and made to perfection.
          </p>
        </div>

        {/* All Products Button */}
        <div className="flex justify-center mb-16">
          <button className="px-10 py-3 bg-green-700 text-white font-bold rounded-full uppercase tracking-widest text-sm hover:bg-green-600 transition-all shadow-lg border border-green-600">
            All Products
          </button>
        </div>

        {/* Carousel Container */}
        <div
          className="relative group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            onClick={() => scroll("left")}
            className="absolute -left-5 top-1/2 -translate-y-1/2 z-20 bg-green-700/90 p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all hidden md:block"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute -right-5 top-1/2 -translate-y-1/2 z-20 bg-green-700/90 p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all hidden md:block"
          >
            <ChevronRight size={28} />
          </button>

          <div
            ref={carouselRef}
            className="flex overflow-x-auto gap-6 no-scrollbar cursor-grab active:cursor-grabbing py-4"
          >
            {products.map((product, index) => (
              <div
                key={product.id}
                onClick={() => setModalIndex(index)}
                className="min-w-75 md:min-w-[320px] group/card relative overflow-hidden rounded-2xl cursor-pointer"
              >
                {/* Image */}
                <div className="w-full h-100 bg-white">
                  <img
                    src={product.img}
                    alt="Product"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                  />
                </div>

                {/* OVERLAY: Slides up from bottom on hover */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center translate-y-full group-hover/card:translate-y-0 transition-transform duration-500 ease-out">
                  <span className="text-white font-bold tracking-[0.3em] text-sm border-b-2 border-green-500 pb-1 uppercase">
                    See the Product
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {modalIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-2000 bg-black/95 flex items-center justify-center p-4 md:p-10"
            onClick={() => setModalIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setModalIndex(null)}
              className="absolute top-6 right-6 text-white bg-white/10 p-3 rounded-full z-2100 backdrop-blur-md border border-white/20 active:scale-90"
            >
              <X size={32} />
            </button>

            {/* Nav Arrows (Desktop) */}
            <button
              onClick={modalPrev}
              className="absolute left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white hidden md:block z-2100"
            >
              <ChevronLeft size={60} />
            </button>
            <button
              onClick={modalNext}
              className="absolute right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white hidden md:block z-2100"
            >
              <ChevronRight size={60} />
            </button>

            <motion.div
              key={modalIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col items-center"
            >
              <img
                src={products[modalIndex].img}
                alt="Product Large"
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
              />
              <h3 className="text-white text-2xl font-bold mt-6 tracking-wide">
                Product Item #{products[modalIndex].id}
              </h3>

              {/* Mobile Nav */}
              <div className="flex gap-10 mt-6 md:hidden">
                <button
                  onClick={modalPrev}
                  className="text-white bg-white/10 p-4 rounded-full"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={modalNext}
                  className="text-white bg-white/10 p-4 rounded-full"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `,
        }}
      />
    </section>
  );
};

export default Products;
