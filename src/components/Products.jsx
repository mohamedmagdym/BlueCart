import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data } = await axios.get("https://dummyjson.com/products");
        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08 },
    },
  };

  if (loading)
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center mt-10 text-gray-600"
      >
        Loading...
      </motion.p>
    );

  return (
    <div className="max-w-[95%] mx-auto py-10">
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="text-4xl font-bold text-gray-900 mb-10 text-center"
      >
        Our Products
      </motion.h1>

      {/* Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
      >
        {products.map((product) => (
          <motion.div
            key={product.id}
            variants={fadeUp}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-gradient-to-b from-white to-gray-100 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 relative group"
          >
            {/* Discount Badge */}
            {product.discountPercentage > 0 && (
              <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 text-xs font-bold px-2 py-1 rounded z-10">
                -{product.discountPercentage}%
              </div>
            )}

            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-48 w-full object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Details */}
            <div className="p-4 flex flex-col justify-between h-[200px]">
              <div>
                <h2 className="font-semibold text-lg text-blue-900 group-hover:text-blue-700 transition-colors duration-300">
                  {product.title}
                </h2>
                <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                  {product.description}
                </p>
              </div>

              {/* Price + Button */}
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold text-blue-600 text-lg">
                  ${product.price}
                </span>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-3 py-1 rounded transition-all duration-300 text-sm shadow-md hover:shadow-lg"
                >
                  Add to Cart
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
