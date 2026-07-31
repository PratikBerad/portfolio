"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#0B1120] text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 text-lg font-semibold mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-600 bg-clip-text text-transparent">
              PRATIK BERAD
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mt-6">
            Data Analyst | Power BI Developer | SQL | Python
          </h2>

          <p className="text-gray-400 mt-8 leading-8 text-lg">
            Passionate Data Analyst skilled in Power BI, SQL, Python,
            Excel, Tableau, and Data Visualization. I transform raw data
            into meaningful insights that help businesses make smarter
            decisions.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="/resume.pdf"
              download
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
            >
              📄 Resume
            </a>

            <a
              href="https://github.com/PratikBerad"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/pratik-berad-256a85258/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-blue-500 text-blue-400 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
            >
              LinkedIn
            </a>

          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/images/profile.jpg"
            alt="Pratik Berad"
            width={380}
            height={380}
            priority
            className="rounded-full border-4 border-blue-500 shadow-2xl object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}