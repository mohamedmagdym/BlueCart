import p from "../assets/p.png";
import p3 from "../assets/p3.png";

function Home() {
  return (
    <div className="font-sans">
      {/* Section 1: Hero */}
      <section className="bg-blue-900 text-white py-20 px-5 md:px-20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 transform transition-transform duration-500 hover:scale-105">
            Sell More with BlueCart
          </h1>
          <p className="mb-6 text-lg">
            BlueCart is your all-in-one e-commerce platform. Manage your store,
            track orders, and boost sales efficiently.
          </p>
          <button className="bg-white text-blue-900 font-semibold px-6 py-3 rounded shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300">
            Start Free Trial
          </button>
        </div>
        <div className="md:w-1/2">
          <img
            src={p}
            alt="Hero Illustration"
            className="w-full rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>

      {/* Section 2: Product Management */}
      <section className="py-20 px-5 md:px-20 bg-gray-50 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <img
            src={p3}
            alt="Product Management"
            className=" rounded-3xl shadow-lg transform hover:scale-105 transition-transform duration-500  "
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold mb-4 transform transition-transform duration-500 hover:scale-105">
            Product Management
          </h2>
          <p className="mb-6 text-gray-700">
            Add, edit, and organize your products easily. Set prices, track
            inventory, and manage your online catalog from anywhere.
          </p>
          <button className="bg-blue-900 text-white font-semibold px-6 py-3 rounded shadow-md hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300">
            Manage Products
          </button>
        </div>
      </section>

      {/* Section 3: Features */}
      <section className="py-20 px-5 md:px-20 bg-gray-50 text-gray-800">
        <h2 className="text-3xl font-bold mb-8 text-center transform transition-transform duration-500 hover:scale-105">
          Why Choose BlueCart?
        </h2>
        <p className="text-center mb-10 text-gray-600">
          BlueCart simplifies e-commerce management, helping you save time,
          reduce errors, and grow your business.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transform hover:scale-105 transition-all duration-500"
            >
              <div className="text-5xl mb-4 animate-bounce">{feature.icon}</div>
              <h3 className="font-bold text-xl mb-2 transform transition-transform duration-500 hover:scale-105">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <button className="bg-blue-900 text-white font-semibold px-6 py-3 rounded shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300">
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
}
export default Home;
