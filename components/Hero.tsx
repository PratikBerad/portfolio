"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-[#0B1120] text-white px-6"
    >
      <motion.div
        className="max-w-5xl text-center"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.p
          className="text-blue-400 text-lg font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          👋 Hello, I'm
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl font-extrabold mt-4 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          PRATIK BERAD
        </motion.h1>

        <motion.h2
          className="text-2xl md:text-3xl text-gray-300 mt-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Data Analyst | Power BI Developer | SQL | Python
        </motion.h2>

        <motion.p
          className="text-gray-400 text-lg mt-8 leading-8 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Passionate Data Analyst skilled in Power BI, SQL, Python, Excel,
          Tableau and Data Visualization. I transform raw data into
          meaningful insights that help businesses make smarter decisions.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <a
            href="/resume.pdf"
            download
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            📄 Download Resume
          </a>

          <a
            href="https://github.com/PratikBerad"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition-all duration-300 hover:scale-105"
          >
            💻 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/pratik-berad-256a85258/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-blue-500 text-blue-400 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-105"
          >
            💼 LinkedIn
          </a>

          <a
            href="#contact"
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            📩 Contact Me
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}