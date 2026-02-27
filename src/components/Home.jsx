import { motion } from "framer-motion";
import p from "../assets/p.png";
import p3 from "../assets/p3.png";

function Home() {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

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

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <div className="font-sans">
      {/* Hero */}
      <section className="bg-blue-900 text-white py-20 px-5 md:px-20 flex flex-col md:flex-row items-center justify-between gap-8">
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="md:w-1/2 mb-10 md:mb-0"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 transform transition-transform duration-500 hover:scale-105">
            Sell More with BlueCart
          </h1>
          <p className="mb-6 text-lg">
            BlueCart is your all-in-one e-commerce platform. Manage your store,
            track orders, and boost sales efficiently.
          </p>
          <motion.button
            whileHover={{ scale: 1.08, y: -3 }}
            transition={{ type: "spring", stiffness: 250 }}
            className="bg-white text-blue-900 font-semibold px-6 py-3 rounded shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
          >
            Start Free Trial
          </motion.button>
        </motion.div>

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="md:w-1/2"
        >
          <img
            src={p}
            alt="Hero Illustration"
            className="w-full rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
          />
        </motion.div>
      </section>

      {/* Product Management */}
      <section className="py-20 px-5 md:px-20 bg-gray-50 flex flex-col md:flex-row items-center gap-8">
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="md:w-1/2 mb-10 md:mb-0"
        >
          <img
            src={p3}
            alt="Product Management"
            className="rounded-3xl shadow-lg transform hover:scale-105 transition-transform duration-500"
          />
        </motion.div>

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="md:w-1/2"
        >
          <h2 className="text-3xl font-bold mb-4 transform transition-transform duration-500 hover:scale-105">
            Product Management
          </h2>
          <p className="mb-6 text-gray-700">
            Add, edit, and organize your products easily. Set prices, track
            inventory, and manage your online catalog from anywhere.
          </p>
          <motion.button
            whileHover={{ scale: 1.08, y: -3 }}
            transition={{ type: "spring", stiffness: 250 }}
            className="bg-blue-900 text-white font-semibold px-6 py-3 rounded shadow-md hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
          >
            Manage Products
          </motion.button>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-20 px-5 md:px-20 bg-gray-50 text-gray-800">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl font-bold mb-8 text-center transform transition-transform duration-500 hover:scale-105"
        >
          Why Choose BlueCart?
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-10 text-gray-600"
        >
          BlueCart simplifies e-commerce management, helping you save time,
          reduce errors, and grow your business.
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {[
            {
              title: "Manage Orders Easily",
              desc: "Track, update, and fulfill orders efficiently from a single dashboard.",
              icon: "📦",
            },
            {
              title: "Update Products Quickly",
              desc: "Add, edit, or remove products in seconds and keep your catalog up-to-date.",
              icon: "🛒",
            },
            {
              title: "Improve Customer Service",
              desc: "Communicate faster, solve issues quickly, and keep your customers happy.",
              icon: "💬",
            },
            {
              title: "Collaborate Seamlessly",
              desc: "Work with your team in real-time to keep everyone in sync.",
              icon: "🤝",
            },
            {
              title: "Analytics & Insights",
              desc: "Get actionable insights to make data-driven decisions.",
              icon: "📊",
            },
            {
              title: "Secure & Reliable",
              desc: "Your data is safe with top-level security measures.",
              icon: "🔒",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ scale: 1.05, y: -6 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transform hover:scale-105 transition-all duration-500"
            >
              <div className="text-5xl mb-4 animate-bounce">{feature.icon}</div>
              <h3 className="font-bold text-xl mb-2 transform transition-transform duration-500 hover:scale-105">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.08, y: -3 }}
            transition={{ type: "spring", stiffness: 250 }}
            className="bg-blue-900 text-white font-semibold px-6 py-3 rounded shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
          >
            Get Started
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}

export default Home;
