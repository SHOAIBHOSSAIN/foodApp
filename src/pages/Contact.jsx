import React from "react";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center bg-gray-200">
        <img
          src={assets.header_img}
          alt="Contact Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 bg-black/50 p-6 rounded-lg text-center text-white">
          <h1 className="text-4xl sm:text-5xl font-bold">Contact Us</h1>
          <p className="mt-2 text-lg sm:text-xl">
            We’d love to hear from you! Send us a message anytime.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="max-w-7xl mx-auto p-6 md:p-12 flex flex-col md:flex-row gap-8">
        {/* Contact Info */}
        <div className="md:w-1/2 bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="text-gray-700 mb-4">
            Have questions, suggestions, or just want to say hi? Reach out to us
            via the following channels:
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img src={assets.basket_icon} alt="Address" className="h-6 w-6" />
              <span>123 Food Street, Dhaka, Bangladesh</span>
            </div>
            <div className="flex items-center gap-4">
              <img src={assets.profile_icon} alt="Phone" className="h-6 w-6" />
              <span>+880 123 456 789</span>
            </div>
            <div className="flex items-center gap-4">
              <img src={assets.mail_icon} alt="Email" className="h-6 w-6" />
              <span>support@foodapp.com</span>
            </div>
          </div>
          <div className="mt-6 flex gap-4">
            <img
              src={assets.facebook_icon}
              alt="Facebook"
              className="h-6 w-6 cursor-pointer hover:scale-110 transition"
            />
            <img
              src={assets.twitter_icon}
              alt="Twitter"
              className="h-6 w-6 cursor-pointer hover:scale-110 transition"
            />
            <img
              src={assets.linkedin_icon}
              alt="LinkedIn"
              className="h-6 w-6 cursor-pointer hover:scale-110 transition"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:w-1/2 bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-6">Send a Message</h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="text"
              placeholder="Subject"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            ></textarea>
            <button
              type="submit"
              className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
