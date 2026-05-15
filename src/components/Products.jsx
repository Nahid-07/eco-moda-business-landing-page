import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();
  const carouselRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [modalIndex, setModalIndex] = useState(null);

  const products = [
    {
      id: 1,
      img: "/assets/tote_bag_one.webp",
      name: "LUNCH / COOLER BAG​",
      details: `Materials :100% recycled twill cotton , 5oz​ Dimensions:18"L x 12"H x 2"W​​`,
    },
    {
      id: 2,
      img: "/assets/tote_bag_two.webp",
      name: "DUFFLE BAG",
      details: `Materials : Canvas, 80% Cotton - Recycled,20% Polyester - Recyled​ Dimensions: 20"L x 10.6"H​`,
    },
    {
      id: 3,
      img: "/assets/tote_bag_three.webp",
      name: "LUNCH / COOLER BAG​",
      details: `Materials :100% recycled Cotton, 9oz Unwashed - Insulated​ Dimensions:14"L x 10"H x 3"W​`,
    },
    {
      id: 4,
      img: "/assets/tote_bag_23.webp",
      name: "DUFFLE BAG",
      details: `Materials : Canvas, 80% Cotton - Recycled,20% Polyester - Recyled​ Dimensions: 20"L x 10.6"H​​`,
    },
    {
      id: 5,
      img: "/assets/tote_bag_five.webp",
      name: "Shopper Tote",
      details: `Materials : 65% Cotton, 35% Polyester, 12 oz​ Dimensions: 10.7"L x 7"H x 4.6"W​​`,
    },
    {
      id: 6,
      img: "/assets/tote_bag_six.webp",
      name: "Shopper Tote",
      details: `Materials : 65% Cotton, 35% Polyester, 12 oz​ Dimensions: 16.25"L x 12"H x 5.25"W​`,
    },
    {
      id: 7,
      img: "/assets/tote_bag_seven.webp",
      name: "Shopper Tote​",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 5oz​Dimensions:13"L x 15"H x 3"W​

​`,
    },
    {
      id: 8,
      img: "/assets/tote_bag_eight.webp",
      name: "DRAWSTRING BAG",
      details: `Materials : Canvas, 80% Cotton - Recycled,20% Polyester – Recycled 9 Oz​ Dimensions: 14"L x 17"H​​`,
    },
    {
      id: 9,
      img: "/assets/tote_bag_nine.webp",
      name: "LUNCH / COOLER BAG​",
      details: `Materials :100% recycled Cotton, 9oz Unwashed​ Dimensions: 12"L x 10"H x 3"W​​`,
    },
    {
      id: 10,
      img: "/assets/tote_bag_ten.webp",
      name: "The Eco-Tote",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 9 oz​ Dimensions:14.57"L x 16"H x 2.36"W`,
    },
    {
      id: 11,
      img: "/assets/tote_bag_eleven.webp",
      name: "The Eco-Tote",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 9 oz​ Dimensions:13.5"L x 16"H x 2.36"W`,
    },
    {
      id: 12,
      img: "/assets/tote_bag_twelve.webp",
      name: "The Eco-Tote",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 9 oz​ Dimensions:14.57"L x 16"H x 2.36"W`,
    },
    {
      id: 13,
      img: "/assets/tote_bag_thirteen.webp",
      name: "The Eco-Tote",
      details: `Materials :Natural Cotton Canvas 10 oz​ Dimensions:17"L x 15"H x 6"W​ Interior pocket with zipper.`,
    },
    {
      id: 14,
      img: "/assets/tote_bag_fourteen.webp",
      name: "Eco Organic Tote",
      details: `Materials : Cotton Fabric , 10 oz​ Dimensions:17"L x 15"H x 6"W​ Interior pocket with zipper, Double Handle​.`,
    },
    {
      id: 15,
      img: "/assets/tote_bag_sixteen.webp",
      name: "Eco Organic Tote",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 9 oz​ Dimensions:16"L x 14"H x 4"W`,
    },
    {
      id: 16,
      img: "/assets/tote_bag_fifteen.webp",
      name: "TOTE BAG",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 12 oz​ Dimensions:14"L x 16"H x 2.36"W`,
    },
    {
      id: 17,
      img: "/assets/tote_bag_seventeen.webp",
      name: "DUFFLE BAG",
      details: " ",
    },
    {
      id: 18,
      img: "/assets/tote_bag_eighteen.webp",
      name: "TOTE BAG",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 9oz​ Dimensions:14"L x 16"H x 3"W​ N.B : Print 500+ Design Variations​​`,
    },
    {
      id: 19,
      img: "/assets/tote_bag_nineteen.webp",
      name: "TOTE BAG",
      details: `Materials : Canvas, 80% Cotton - Recycled,20% Polyester - Recyled​ Dimensions:15.7"L x 14.5"H x 4"W​

​`,
    },
    {
      id: 20,
      img: "/assets/tote_bag_twenty.webp",
      name: "TOTE BAG",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 9oz​ Dimensions:14"L x 16"H x 3"W​ N.B : Print 500+ Design Variations​

​

​`,
    },
    {
      id: 21,
      img: "/assets/tote_bag_21.webp",
      name: "TOTE BAG",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 9oz​ Dimensions:14"L x 16"H x 3"W​ N.B : Print 500+ Design Variations​​`,
    },
    {
      id: 22,
      img: "/assets/tote_bag_22.webp",
      name: "TOTE BAG",
      details: `Materials :100% Cotton - Recycled Open End Carded 7 Oz Fabric washed​ Dimensions:15.7"L x 14.5"H x 4"W​

​`,
    },
    {
      id: 23,
      img: "/assets/tote_bag_four.webp",
      name: "SHOPPER TOTE",
      details: `Materials :100% recycled Cotton, 12oz​ Dimensions:13"L x 15"H x 2"W​`,
    },

    {
      id: 24,
      img: "/assets/tote_bag_24.webp",
      name: "DUFFLE BAG",
      details: `Materials :  100% Cotton - Organic Ring Spun Combed – 5 oz washed​ Dimensions:15.7"L x 14.5"H x 4"W​​`,
    },
    {
      id: 25,
      img: "/assets/tote_bag_25.webp",
      name: "TOTE BAG",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 8oz​ Dimensions:19"L x 16"H x 3"W​ N.B : Print 500+ Design Variations`,
    },
    {
      id: 26,
      img: "/assets/tote_bag_26.webp",
      name: "TOTE BAG",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 8oz​ Dimensions:19"L x 16"H x 3"W​ N.B : Print 500+ Design Variations​

​`,
    },
    {
      id: 27,
      img: "/assets/tote_bag_27.webp",
      name: "TOTE BAG",
      details: `Materials :70% recycled cotton, 30% Recycled Polyester, 8oz​ Dimensions:16"L x 16"H x 3"W​ N.B : Print 500+ Design Variations​

​`,
    },
  ];

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 360;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    let interval;
    if (!isPaused && modalIndex === null) {
      interval = setInterval(() => {
        if (carouselRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
          } else {
            carouselRef.current.scrollBy({ left: 360, behavior: "smooth" });
          }
        }
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isPaused, modalIndex]);

  const modalNext = (e) => {
    e?.stopPropagation();
    setModalIndex((prev) => (prev + 1) % products.length);
  };
  const modalPrev = (e) => {
    e?.stopPropagation();
    setModalIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <section id="products" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-200 pb-10 gap-6">
          <div>
            <h2 className="text-5xl md:text-6xl font-serif text-[#0a2e1f] mb-4">
              The Collection
            </h2>
            <p className="text-lg text-slate-500 font-light">
              Designed with passion. Crafted with purpose.
            </p>
          </div>
          <button
            onClick={() => navigate("/products")}
            className="bg-[#0a2e1f] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-green-800 transition-all"
          >
            View All Products
          </button>
        </div>

        {/* Carousel */}
        <div
          className="relative group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Custom Nav Arrows */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-4 rounded-full text-[#0a2e1f] opacity-0 group-hover:opacity-100 transition-all hidden md:block hover:scale-110"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute -right-6 top-1/2 -translate-y-1/2 z-20 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-4 rounded-full text-[#0a2e1f] opacity-0 group-hover:opacity-100 transition-all hidden md:block hover:scale-110"
          >
            <ChevronRight size={24} />
          </button>

          <div
            ref={carouselRef}
            className="flex overflow-x-auto gap-8 no-scrollbar cursor-grab active:cursor-grabbing py-8"
          >
            {products.map((product, index) => (
              <div
                key={product.id}
                onClick={() => setModalIndex(index)}
                className="min-w-[320px] md:min-w-85 group/card relative rounded-3xl overflow-hidden cursor-pointer bg-gray-50 border border-gray-100 shadow-sm"
              >
                <div className="w-full h-112.5">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                  />
                </div>

                {/* Eco-Luxury Hover Overlay */}
                <div className="absolute inset-0 bg-[#0a2e1f]/40 backdrop-blur-[2px] flex flex-col items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 ease-out">
                  <span className="bg-white text-[#0a2e1f] px-8 py-3 rounded-full font-bold tracking-[0.2em] text-xs uppercase transform translate-y-4 group-hover/card:translate-y-0 transition-transform duration-500 shadow-xl">
                    View Detail
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LUXURY MODAL */}
      <AnimatePresence>
        {modalIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-2000 bg-[#fdfbf7]/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setModalIndex(null)}
          >
            <button
              onClick={() => setModalIndex(null)}
              className="absolute top-8 right-8 text-[#0a2e1f] bg-white shadow-xl p-4 rounded-full z-[2100 active:scale-90 transition-transform"
            >
              <X size={24} />
            </button>

            <button
              onClick={modalPrev}
              className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0a2e1f] hidden md:block z-2100 transition-colors"
            >
              <ChevronLeft size={48} />
            </button>
            <button
              onClick={modalNext}
              className="absolute right-8 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0a2e1f] hidden md:block z-2100 transition-colors"
            >
              <ChevronRight size={48} />
            </button>

            <motion.div
              key={modalIndex}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ ease: "easeOut", duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center"
            >
              <img
                src={products[modalIndex].img}
                alt="Product Large"
                className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] border border-gray-200"
              />
              <h3 className="text-[#0a2e1f] text-4xl font-serif mt-8">
                {products[modalIndex].name}
              </h3>
              <p className="text-green-700 uppercase tracking-widest text-sm font-bold mt-4 text-center ">
                {products[modalIndex].details}
              </p>
              <div className="flex gap-10 mt-8 md:hidden">
                <button
                  onClick={modalPrev}
                  className="text-[#0a2e1f] bg-white shadow-lg p-4 rounded-full"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={modalNext}
                  className="text-[#0a2e1f] bg-white shadow-lg p-4 rounded-full"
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
