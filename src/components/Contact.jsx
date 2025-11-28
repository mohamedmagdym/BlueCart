import React, { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    let newErrors = {};

    // Validate Name
    if (name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters.";
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Validate Message
    if (msg.trim().length < 10) {
      newErrors.msg = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);

    // If no errors
    if (Object.keys(newErrors).length === 0) {
      alert("Message sent successfully!");
    }
  }

  return (
    <div className="bg-[#F0F4F8] min-h-screen py-20 px-6 md:px-20 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-10 md:p-16">
        <h2 className="text-4xl font-bold text-[#0D3B66] mb-6 text-center">
          Contact Us
        </h2>

        <p className="text-[#333333] text-lg text-center mb-12">
          Have questions or need help? We're here to support you anytime.
        </p>

        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col">
            <label className="font-semibold mb-2 text-[#0D3B66]">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:border-[#0D3B66] shadow-sm bg-[#FAFAFA]"
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && (
              <span className="text-red-600 text-sm mt-1">{errors.name}</span>
            )}
          </div>

          <div className="flex flex-col">
            <label className="font-semibold mb-2 text-[#0D3B66]">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:border-[#0D3B66] shadow-sm bg-[#FAFAFA]"
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && (
              <span className="text-red-600 text-sm mt-1">{errors.email}</span>
            )}
          </div>

          <div className="md:col-span-2 flex flex-col">
            <label className="font-semibold mb-2 text-[#0D3B66]">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message..."
              className="border border-gray-300 p-3 rounded-xl resize-none focus:outline-none focus:border-[#0D3B66] shadow-sm bg-[#FAFAFA]"
              onChange={(e) => setMsg(e.target.value)}
            ></textarea>
            {errors.msg && (
              <span className="text-red-600 text-sm mt-1">{errors.msg}</span>
            )}
          </div>

          <div className="md:col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              className="bg-[#0D3B66] text-white py-3 px-10 rounded-xl font-semibold text-lg hover:bg-[#0A2C4A] transition-all duration-300 shadow-lg hover:scale-105"
            >
              Send Message
            </button>
          </div>
        </form>

        <div className="mt-16 text-center text-[#333333] text-lg space-y-2">
          <p>
            <span className="font-bold text-[#0D3B66]">Email:</span>{" "}
            apomagdy61@gmail.com
          </p>
          <p>
            <span className="font-bold text-[#0D3B66]">Phone:</span>{" "}
            +201211364187
          </p>
          <p>
            <span className="font-bold text-[#0D3B66]">Address:</span> 123
            BlueCart Street, Cairo, Egypt
          </p>
        </div>
      </div>
    </div>
  );
}
