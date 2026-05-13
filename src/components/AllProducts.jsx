import { useEffect } from "react";
import { motion } from "framer-motion";

const AllProducts = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const allProducts = [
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

  return (
    <div className="min-h-screen bg-[#fdfbf7] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Page Header */}
        <div className="mb-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif text-[#0a2e1f] mb-6"
          >
            The Full <span className="italic text-green-700">Collection</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-lg text-slate-500 font-light max-w-2xl mx-auto"
          >
            Explore our complete range of 100% organic, sustainably manufactured
            accessories. Designed to elevate your brand while protecting our
            ecosystem.
          </motion.p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {allProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: (index % 3) * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative w-full h-125 rounded-4xl overflow-hidden bg-gray-100 mb-6 shadow-sm border border-gray-100">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0a2e1f]/0 group-hover:bg-[#0a2e1f]/20 transition-colors duration-500"></div>
              </div>

              <div className="flex justify-between items-start px-2">
                <div>
                  <h3 className="text-2xl font-serif text-[#0a2e1f] mb-1 group-hover:text-green-700 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    {product.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
