"use client";

import { useState } from "react";
import Image from "next/image";
import { FaRocket, FaShieldAlt, FaHeadphones, FaBolt } from "react-icons/fa";

export default function HomePage() {
  const [openModal, setOpenModal] = useState(null);

  const products = [
    {
      src: "https://storage.googleapis.com/a1aa/image/a3e62c2a-b239-457d-a10f-fe7681c477a1.jpg",
      title: "Smart Watch Pro",
      desc: "Monitor your health and stay connected seamlessly.",
      details:
        "Heart rate monitor, sleep tracking, notifications, GPS, and long battery life.",
    },
    {
      src: "https://storage.googleapis.com/a1aa/image/4cc962d8-4795-44b8-8d28-7524577f96d5.jpg",
      title: "Wireless Earbuds X",
      desc: "Immersive sound, noise cancellation, and comfort.",
      details:
        "20 hours battery, touch controls, water-resistant, premium sound quality.",
    },
    {
      src: "https://storage.googleapis.com/a1aa/image/45ba913b-fe48-47fa-f3ba-75263b4aa5da.jpg",
      title: "Smart Hub Max",
      desc: "Control your smart home devices with ease.",
      details:
        "Voice control, scheduling, automation, multi-device connectivity.",
    },
    {
      src: "https://storage.googleapis.com/a1aa/image/5b7591fd-b7d3-450b-2f2e-c95797d63d29.jpg",
      title: "Portable Power 20000",
      desc: "Charge devices rapidly anywhere you go.",
      details:
        "20000mAh, multiple ports, fast charging, travel-friendly compact design.",
    },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-[#0a0a10] text-white font-sans">

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-purple-900 to-indigo-900 text-center py-24 px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-400">
          Futuristic Gadgets, Future Ready
        </h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-xl mx-auto mb-8">
          Explore innovative tech that makes life smarter, simpler, and stylish.
        </p>
        <a
          href="/products"
          className="inline-block px-8 py-3 bg-pink-500 hover:bg-pink-600 rounded-full font-semibold text-black shadow-lg transition transform hover:scale-105"
        >
          Explore Products
        </a>
      </section>

      {/* Feature Highlights */}
      <section className="py-16 max-w-6xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[
          { icon: <FaRocket />, title: "Fast Delivery", desc: "Receive your orders in record time." },
          { icon: <FaShieldAlt />, title: "Secure Payments", desc: "Encrypted & safe transactions." },
          { icon: <FaHeadphones />, title: "24/7 Support", desc: "Expert help anytime you need." },
          { icon: <FaBolt />, title: "High Performance", desc: "Cutting-edge tech, always." },
        ].map((feature, i) => (
          <div key={i} className="bg-[#111122] p-6 rounded-3xl shadow-lg hover:shadow-pink-500/50 transition transform hover:-translate-y-2">
            <div className="text-pink-500 text-4xl mb-4">{feature.icon}</div>
            <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Shop / Daily Deals */}
      <section className="py-16 bg-[#111122] px-6 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-8 rounded-3xl shadow-lg">
        <div className="md:w-1/2">
          <span className="inline-block bg-yellow-500 text-black px-3 py-1 rounded-full text-sm mb-3 font-bold">HOT DEAL</span>
          <h2 className="text-3xl font-bold mb-2">Today's Special</h2>
          <p className="text-gray-300 mb-4">Exclusive deals on trending gadgets.</p>
          <div className="flex items-center gap-3 mb-6">
            <span className="font-bold text-2xl">$79</span>
            <span className="line-through text-gray-500">$129</span>
            <span className="bg-green-700 text-green-300 px-2 py-0.5 rounded-full text-xs">-39%</span>
          </div>
          <a className="px-6 py-2 bg-yellow-500 hover:bg-yellow-400 rounded-full font-semibold text-black shadow transition transform hover:scale-105" href="/products">
            Shop Now
          </a>
        </div>
        <div className="md:w-1/2">
          <Image
            src="https://storage.googleapis.com/a1aa/image/c0c3068d-c4a5-4443-4849-3983cf721e6a.jpg"
            alt="Deal Product"
            width={400}
            height={300}
            className="rounded-3xl shadow-lg hover:scale-105 transition-transform w-full"
          />
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {products.map((product, i) => (
          <div key={i} className="bg-[#111122] p-6 rounded-3xl shadow-lg flex flex-col items-center hover:shadow-pink-500/50 transition transform hover:-translate-y-2">
            <Image src={product.src} alt={product.title} width={160} height={160} className="rounded-xl mb-4 object-contain" />
            <h3 className="font-bold text-lg mb-2">{product.title}</h3>
            <p className="text-gray-400 text-sm mb-4">{product.desc}</p>
            <button
              onClick={() => setOpenModal(i)}
              className="px-4 py-2 bg-pink-500 hover:bg-pink-600 rounded-full font-semibold text-black shadow transition transform hover:scale-105"
            >
              View Details
            </button>

            {openModal === i && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
                <div className="bg-[#111122] p-6 rounded-3xl max-w-md w-full shadow-2xl relative">
                  <button
                    onClick={() => setOpenModal(null)}
                    className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl font-bold"
                  >
                    ✕
                  </button>
                  <Image src={product.src} alt={product.title} width={400} height={400} className="rounded-2xl mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-pink-400">{product.title}</h3>
                  <p className="text-gray-300">{product.details}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </section>

    </main>
  );
}
