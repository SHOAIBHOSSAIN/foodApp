import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center bg-gray-200">
        <img
          src={assets.header_img}
          alt="About Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 bg-black/50 p-6 rounded-lg text-center text-white">
          <h1 className="text-4xl sm:text-5xl font-bold">About Us</h1>
          <p className="mt-2 text-lg sm:text-xl">
            Discover the story behind our delicious food and passionate team
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto p-6 md:p-12 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4">
            At our food app, we are passionate about delivering high-quality,
            fresh meals right to your doorstep. Our journey began with the
            simple idea of making delicious food accessible to everyone, anytime
            and anywhere.
          </p>
          <p className="text-gray-700">
            Our chefs use only the finest ingredients, crafting every dish with
            care and precision. From classic favorites to innovative creations,
            we ensure every bite brings joy to our customers.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src={assets.header_img}
            alt="Our Story"
            className="rounded-lg shadow-lg w-full h-72 object-cover"
          />
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl font-bold mb-8">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-semibold text-xl mb-2">Quality</h3>
              <p className="text-gray-600">
                We only use fresh ingredients to make every meal delicious and
                healthy.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-semibold text-xl mb-2">Speed</h3>
              <p className="text-gray-600">
                Fast delivery is our promise. Get your favorite meals in record
                time.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-semibold text-xl mb-2">Customer First</h3>
              <p className="text-gray-600">
                Your satisfaction matters most. We ensure every order exceeds
                expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto p-6 md:p-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Example team member */}
          <div className="bg-gray-50 p-4 rounded-lg shadow text-center hover:shadow-lg transition">
            <img
              src={assets.profile_icon}
              alt="Team Member"
              className="mx-auto w-24 h-24 object-cover rounded-full mb-4"
            />
            <h3 className="font-semibold text-lg">John Doe</h3>
            <p className="text-gray-600 text-sm">Chef & Founder</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg shadow text-center hover:shadow-lg transition">
            <img
              src={assets.profile_icon}
              alt="Team Member"
              className="mx-auto w-24 h-24 object-cover rounded-full mb-4"
            />
            <h3 className="font-semibold text-lg">Jane Smith</h3>
            <p className="text-gray-600 text-sm">Operations Manager</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg shadow text-center hover:shadow-lg transition">
            <img
              src={assets.profile_icon}
              alt="Team Member"
              className="mx-auto w-24 h-24 object-cover rounded-full mb-4"
            />
            <h3 className="font-semibold text-lg">Michael Lee</h3>
            <p className="text-gray-600 text-sm">Marketing Lead</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg shadow text-center hover:shadow-lg transition">
            <img
              src={assets.profile_icon}
              alt="Team Member"
              className="mx-auto w-24 h-24 object-cover rounded-full mb-4"
            />
            <h3 className="font-semibold text-lg">Sarah Brown</h3>
            <p className="text-gray-600 text-sm">Delivery Manager</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
