import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/Profile.jpg";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <section id="about" className="py-20 px-4 md:px-6">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-blue-500 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Gradient border */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 rounded-full p-1 animate-pulse">
                <div className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src={profile}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-green-400 opacity-70 animate-ping"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-blue-400 opacity-70 animate-pulse"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold mb-6">
              Turning complex code into simple, beautiful user experiences
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              I'm a passionate full-stack developer with over 2 years of
              experience specializing in the MERN stack. I enjoy building
              performant, intuitive, and scalable applications—from sleek
              front-end interfaces to robust back-end systems.
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed">
              I thrive on turning complex problems into simple, beautiful, and
              intuitive solutions. When I'm not coding, you can find me
              exploring new AI technologies, contributing to open-source
              projects, or hiking in nature.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-bold text-green-400 mb-2">Frontend</h4>
                <p className="text-gray-400 text-lg">
                  React, Redux, Next.js, Tailwind CSS, Framer Motion
                </p>
              </div>
              <div>
                <h4 className="font-bold text-blue-400 mb-2">Backend</h4>
                <p className="text-gray-400 text-lg">
                  Node.js, Express, MongoDB, REST APIs, Redis
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
