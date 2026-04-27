import { useEffect } from "react";
import { motion } from "framer-motion";

const AllProducts = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const allProducts = [
    {
      id: 1,
      img: "/assets/product1.jpeg",
      name: "The Eco-Tote 1",
      category: "Tote Bag",
    },
    {
      id: 2,
      img: "/assets/product2.jpeg",
      name: "The Eco-Tote 2",
      category: "Handbag",
    },
    {
      id: 3,
      img: "/assets/product3.jpeg",
      name: "The Eco-Tote 3",
      category: "Tote Bag",
    },
    {
      id: 4,
      img: "/assets/product4.jpeg",
      name: "The Eco-Tote 4",
      category: "Accessories",
    },
    {
      id: 5,
      img: "/assets/product5.jpeg",
      name: "The Eco-Tote 5",
      category: "Handbag",
    },
    {
      id: 6,
      img: "/assets/product6.jpeg",
      name: "The Eco-Tote 6",
      category: "Tote Bag",
    },
    {
      id: 7,
      img: "/assets/product7.jpeg",
      name: "The Eco-Tote 7",
      category: "Accessories",
    },
    {
      id: 8,
      img: "/assets/product8.jpeg",
      name: "The Eco-Tote 8",
      category: "Handbag",
    },
    {
      id: 9,
      img: "/assets/product9.jpeg",
      name: "The Eco-Tote 9",
      category: "Tote Bag",
    },
    {
      id: 10,
      img: "/assets/product10.jpeg",
      name: "The Eco-Tote 10",
      category: "Accessories",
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
                    {product.category}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#0a2e1f] group-hover:border-[#0a2e1f] group-hover:text-white transition-all duration-300 text-[#0a2e1f]">
                  →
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
