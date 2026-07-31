"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#111827] text-white">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-blue-400">
              Who am I?
            </h3>

            <p className="text-gray-300 leading-8">
              I'm <span className="font-semibold text-white">Pratik Berad</span>,
              a passionate Data Analyst with a strong interest in solving
              business problems using data. I enjoy working with Power BI,
              SQL, Python, Excel, and data visualization.
            </p>

            <p className="text-gray-300 leading-8 mt-6">
              I love transforming raw data into meaningful insights through
              dashboards and analytics. I'm continuously learning and building
              projects that strengthen my technical and analytical skills.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {[
              { value: "3+", label: "Projects" },
              { value: "5+", label: "Technologies" },
              { value: "100%", label: "Dedication" },
              { value: "∞", label: "Learning" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#1F2937] rounded-xl p-6 text-center hover:scale-105 transition duration-300"
              >
                <h3 className="text-4xl font-bold text-blue-400">
                  {item.value}
                </h3>

                <p className="mt-3 text-gray-300">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}