import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      className="bg-linear-to-r from-gray-900 to-gray-800 text-white shadow-inner mt-10"
    >
      <motion.div
        variants={container}
        className="max-w-[90%] mx-auto py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-3 gap-8"
      >
        {/* Brand */}
        <motion.div variants={fadeUp}>
          <h1 className="text-2xl font-bold mb-4">BlueCart</h1>
          <p className="text-gray-300">
            Providing the best products and services to make your life easier
            and more stylish.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={fadeUp}>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="flex flex-col gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/products", label: "Products" },
              { to: "/about", label: "About Us" },
              { to: "/contact", label: "Contact" },
            ].map((item, i) => (
              <motion.li
                key={i}
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to={item.to}
                  className="hover:text-gray-300 transition-colors duration-300"
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Social */}
        <motion.div variants={fadeUp}>
          <h2 className="text-xl font-semibold mb-4">Follow Us</h2>
          <div className="flex gap-4 text-white">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
              (Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.2, y: -3 }}
                  transition={{ type: "spring", stiffness: 250 }}
                  className="hover:text-gray-300 transition-colors duration-300"
                >
                  <Icon size={20} />
                </motion.a>
              ),
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* Copyright */}
      <motion.div
        variants={fadeUp}
        className="border-t border-gray-700 py-4 text-center text-gray-400 text-sm"
      >
        © {new Date().getFullYear()} BlueCart. All rights reserved.
      </motion.div>
    </motion.footer>
  );
}
