import React from "react";
import { motion } from "framer-motion";
import intern from "../assets/intern.webp";

const Experience = () => {
  const experiences = [
    {
      role: "Data Anlyst intern",
      company: "imarticus pvt ltd",
      period: "Aug 2025 - present",
      description:
        "During my internship at Imarticus Pvt. Ltd., I developed and maintained SQL-based ETL workflows, leveraged pandas and NumPy for exploratory data analysis, and created insightful dashboards in Power BI to support data-driven strategy.",
      technologies: ["SQL", "PYTHON", "EDA", "NUMPY", "PANDAS", "POWER BI"],
      icon: intern,
      // isImage: true,
    },
  ];

  const education = [
    {
      degree: "Bachelor of computer application",
      institution: "Tilak Maharashtra University",
      period: "2023 - 2026",
      description:
        "Specialized in web technologies and software Appliation. Graduated with honors.",
      icon: "🎓",
    },
  ];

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
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
    },
  };

  return (
    <section id="experience" className="py-20 px-4 md:px-6 bg-gray-800/30">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-blue-500 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 flex items-center">
              <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mr-2">
                Work Experience
              </span>
            </h3>

            <motion.div
              className="relative"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* Timeline line */}
              <div className="absolute left-7 top-1 h-full w-0.5 bg-gradient-to-b from-green-400 to-blue-500"></div>

              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="mb-10 ml-4 relative"
                >
                  {/* Timeline dot */}
                  {/* Timeline dot */}
                  {/* Timeline dot */}
                  <div className="absolute -left-10 top-1 w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center border-2 border-green-400">
                    <img
                      src={exp.icon}
                      alt="Intern Icon"
                      className="w-10 h-10 object-contain rounded-full"
                    />
                  </div>

                  <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border-l-4 border-green-400">
                    <h4 className="text-xl font-semibold mb-1">{exp.role}</h4>
                    <div className="flex flex-wrap items-center justify-between mb-3">
                      <span className="text-blue-300">{exp.company}</span>
                      <span className="text-gray-400 text-sm">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs bg-gray-700 px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 flex items-center">
              <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent mr-2">
                Education
              </span>
            </h3>

            <motion.div
              className="relative"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* Timeline line */}
              <div className="absolute left-7 top-1 h-full w-0.5 bg-gradient-to-b from-purple-400 to-blue-500"></div>

              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="mb-10 ml-4 relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-10 top-1 w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center border-2 border-purple-400">
                    <span className="text-xl">{edu.icon}</span>
                  </div>

                  <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border-l-4 border-purple-400">
                    <h4 className="text-xl font-semibold mb-1">{edu.degree}</h4>
                    <div className="flex flex-wrap items-center justify-between mb-3">
                      <span className="text-blue-300">{edu.institution}</span>
                      <span className="text-gray-400 text-sm">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-gray-300">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
