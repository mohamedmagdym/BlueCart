import React from "react";
import { motion } from "framer-motion";
import about1 from "../assets/about1.jpeg";
import about2 from "../assets/about2.jpeg";
import about3 from "../assets/about3.jpeg";

export default function About() {

  const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 60 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="bg-[#F0F4F8] text-[#333333] font-sans">

      {/* Section 1 */}
      <section className="px-6 md:px-20 py-20 flex flex-col md:flex-row items-center gap-10">
        
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="md:w-1/2"
        >
          <h2 className="text-4xl font-bold mb-6 text-[#0D3B66] transform transition-transform duration-500 hover:scale-105">
            About BlueCart
          </h2>
          <p className="text-lg leading-relaxed text-[#333333]">
            BlueCart is an E-commerce platform built to simplify online shopping
            and give users a smooth, fast, and reliable experience from browsing
            products to receiving their orders.
          </p>
        </motion.div>

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="md:w-1/2"
        >
          <img
            src={about1}
            alt="About BlueCart"
            className="rounded-2xl shadow-2xl w-full h-auto object-cover transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl"
          />
        </motion.div>

      </section>

      {/* Section 2 */}
      <section className="bg-[#FAF0CA] px-6 md:px-20 py-20 flex flex-col md:flex-row items-center gap-10 rounded-3xl">

        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="md:w-1/2 order-2 md:order-1"
        >
          <img
            src={about2}
            alt="Our Mission"
            className="rounded-2xl shadow-2xl w-full h-auto object-cover transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl"
          />
        </motion.div>

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="md:w-1/2 order-1 md:order-2"
        >
          <h2 className="text-4xl font-bold mb-6 text-[#0D3B66] transform transition-transform duration-500 hover:scale-105">
            Our Mission
          </h2>
          <p className="text-lg leading-relaxed text-[#333333]">
            Our mission is to deliver a seamless online shopping journey. Every
            step is designed to ensure simplicity, clarity, speed, and security
            for all users.
          </p>
        </motion.div>

      </section>

      {/* Section 3 */}
      <section className="px-6 md:px-20 py-20 flex flex-col md:flex-row items-center gap-10">

        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="md:w-1/2"
        >
          <h2 className="text-4xl font-bold mb-6 text-[#0D3B66] transform transition-transform duration-500 hover:scale-105">
            Why Choose BlueCart?
          </h2>
          <ul className="text-lg leading-relaxed text-[#333333] list-disc pl-6 space-y-2">
            <li>Modern and user-friendly interface</li>
            <li>Fast performance and optimized loading</li>
            <li>Secure and flexible payment methods</li>
            <li>Order tracking from start to finish</li>
            <li>Competitive pricing and smooth experience</li>
          </ul>
        </motion.div>

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="md:w-1/2"
        >
          <img
            src={about3}
            alt="Why BlueCart"
            className="rounded-2xl shadow-2xl w-full h-auto object-cover transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl"
          />
        </motion.div>

      </section>

    </div>
  );
}