import React, { useEffect, useState } from "react";
import axios from "axios";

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

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;

  return (
    <div className="max-w-[95%] mx-auto py-10">
      <h1 className="text-4xl font-bold text-gray-900 mb-10 text-center">
        Our Products
      </h1>

      {/* Grid المنتجات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gradient-to-b from-white to-gray-100 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 relative group"
          >
            {/* Badge الخصم */}
            {product.discountPercentage > 0 && (
              <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 text-xs font-bold px-2 py-1 rounded z-10">
                -{product.discountPercentage}%
              </div>
            )}

            {/* صورة المنتج */}
            <div className="overflow-hidden">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-48 w-full object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* تفاصيل المنتج */}
            <div className="p-4 flex flex-col justify-between h-[200px]">
              <div>
                <h2 className="font-semibold text-lg text-blue-900 group-hover:text-blue-700 transition-colors duration-300">
                  {product.title}
                </h2>
                <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                  {product.description}
                </p>
              </div>

              {/* السعر والزر */}
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold text-blue-600 text-lg">
                  ${product.price}
                </span>
                <button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-3 py-1 rounded transition-all duration-300 text-sm shadow-md hover:shadow-lg">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
