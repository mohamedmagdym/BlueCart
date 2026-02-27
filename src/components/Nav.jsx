import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../assets/logo.png";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "products", label: "Products" },
    { to: "about", label: "About us" },
    { to: "contact", label: "Contact" },
  ];

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-linear-to-r from-blue-700/90 to-cyan-950/90 backdrop-blur-md shadow-2xl sticky top-0 z-50"
    >
      <div className="max-w-[80%] mx-auto flex items-center justify-between py-1 sm:py-3">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.08, rotate: 2 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="cursor-pointer group"
        >
          <img
            src={Logo}
            alt="Logo"
            className="h-16 sm:h-20 w-auto transition-all duration-300 group-hover:scale-110 group-hover:rotate-1"
          />
        </motion.div>

        {/* Desktop Links */}
        <motion.ul
          variants={container}
          initial="hidden"
          animate="show"
          className="hidden md:flex gap-6 sm:gap-10 text-white font-semibold text-lg"
        >
          {links.map((itemLink, i) => (
            <motion.li key={i} variants={item} className="relative group">
              <Link
                to={itemLink.to}
                className="transition-all duration-300 group-hover:text-cyan-300"
              >
                {itemLink.label}
              </Link>
              <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
            </motion.li>
          ))}
        </motion.ul>

        {/* Hamburger */}
        <div
          className="md:hidden flex flex-col gap-1 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span
            className={`block h-1 w-6 bg-white transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-1.5" : ""}`}
          ></span>
          <span
            className={`block h-1 w-6 bg-white transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`block h-1 w-6 bg-white transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
          ></span>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden bg-gradient-to-r from-blue-700/90 to-cyan-950/90 backdrop-blur-md overflow-hidden"
          >
            <motion.ul
              variants={container}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-4 text-white font-semibold text-lg items-center py-4"
            >
              {links.map((itemLink, i) => (
                <motion.li
                  key={i}
                  variants={item}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="relative group"
                >
                  <Link
                    to={itemLink.to}
                    className="transition-all duration-300 group-hover:text-cyan-300"
                    onClick={() => setIsOpen(false)}
                  >
                    {itemLink.label}
                  </Link>
                  <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
