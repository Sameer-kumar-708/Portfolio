import React from "react";
import { motion } from "framer-motion";
import swiggy from "../assets/Swiggy.png";
import leetcode from "../assets/Leetcode.png";
import Movie from "../assets/Movie.png";
import SamAi from "../assets/SamAi.png";
import RoomChat from "../assets/RoomChat.png";

const Projects = () => {
  const projects = [
    {
      title: "LeetCode Clone",
      description:
        "A full-stack coding platform with problem-solving challenges and code execution environment.",
      image: leetcode,
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      liveLink: "#",
      codeLink: "https://github.com/Sameer-kumar-708/LeetCode.git",
      featured: false,
    },
    {
      title: "Swiggy Clone",
      description:
        "Food delivery app clone with real-time order tracking, restaurant listings, and payment integration.",
      image: swiggy,
      technologies: ["React", "Redux", "Tailwind CSS", "Firebase"],
      liveLink: "https://swiggy-clone-orcin.vercel.app/",
      codeLink: "https://github.com/Sameer-kumar-708/Swiggy-Clone.git",
      featured: true,
    },
    {
      title: "Movie App",
      description:
        "Productivity application with drag-and-drop functionality, team collaboration, and analytics.",
      image: Movie,
      technologies: ["HTML", "CSS", "JAVASCRIPT", "BOOTSTRAP"],
      liveLink: "https://movieapp-blond-iota.vercel.app/",
      codeLink: "https://github.com/Sameer-kumar-708/Movie-App",
      featured: true,
    },
    {
      title: "SamAi",
      description:
        "Complete online shopping experience with product filtering, cart, and secure checkout.",
      image: SamAi,
      technologies: ["REACT JS", "GEMINI API", "Tailwind CSS"],
      liveLink: "https://chat-app-psi-seven-10.vercel.app/",
      codeLink: "https://github.com/Sameer-kumar-708/Chat-app.git",
      featured: true,
    },
    {
      title: "RoomChat",
      description:
        "RoomChat is a real-time chat application built with WebSockets, enabling instant messaging across multiple chat rooms. It provides low-latency, bi-directional communication for a seamless user experience.",
      image: RoomChat,
      technologies: ["EXPRESS JS", "NODE JS", "WEBSOCKET"],
      liveLink: "https://roomchat-i6os.onrender.com/",
      codeLink: "https://github.com/Sameer-kumar-708/RoomChat.git",
      featured: true,
    },
    {
      title: "Whatapp clone",
      description:
        "Real-time weather application with forecasts, maps, and historical data visualization.",
      image: "#",
      technologies: ["React", "Chart.js", "WEBRTC", "NODE JS", "EXPRESS JS"],
      liveLink: "#",
      codeLink: "https://github.com/yourusername/weather-dashboard",
      featured: false,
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <section id="projects" className="py-20 px-4 md:px-6 bg-gray-900">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-blue-500 mx-auto"></div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden group hover:bg-gray-700/50 transition-all duration-500 hover:-translate-y-2 border border-gray-700"
            >
              <div className="h-48 bg-gray-700 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-70"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-green-400 to-blue-500 text-xs font-bold px-2 py-1 rounded">
                    Featured
                  </div>
                )}
              </div>

              <div className="p-6">
                <p className="text-gray-300 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between">
                  <motion.a
                    href={project.liveLink}
                    className={`text-sm font-medium text-white px-4 py-2 rounded-lg transition-all ${
                      project.liveLink !== "#"
                        ? "bg-gradient-to-r from-green-500 to-blue-500 hover:shadow-lg hover:shadow-green-500/30"
                        : "bg-gray-600 cursor-not-allowed opacity-70"
                    }`}
                    whileHover={project.liveLink !== "#" ? { scale: 1.05 } : {}}
                    whileTap={project.liveLink !== "#" ? { scale: 0.95 } : {}}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.liveLink !== "#" ? "Live Demo" : "Coming Soon"}
                  </motion.a>
                  <motion.a
                    href={project.codeLink}
                    className="text-sm font-medium text-white border border-gray-600 px-4 py-2 rounded-lg hover:bg-gray-700/50 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Code
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
