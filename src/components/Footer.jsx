import React from "react";
import { motion } from "framer-motion";
import github from "../assets/github.png";
import gmail from "../assets/gmail.png";
import linkedin from "../assets/linkedin.png";
import twitter from "../assets/twitter.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Sameer-kumar-708",
      icon: github,
      isImage: true,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/sameer-kumar-394073315/",
      icon: linkedin,
      isImage: true,
    },
    {
      name: "Email",
      url: "sameerkum.dev01@gmail.com",
      icon: gmail,
      isImage: true,
    },
    {
      name: "Twitter",
      url: "https://x.com/Sameer_kumar123?t=_H_4tHEkL-ar5xhMhtYzeg&s=09",
      icon: twitter,
      isImage: true,
    },
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12 px-4 md:px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-4">
              Sameer Kumar
            </h3>
            <p className="text-gray-400 mb-6">
              Creating beautiful, functional, and user-focused digital
              experiences.
            </p>
            <p className="text-gray-500 text-sm">
              © {currentYear} Sameer Kumar. All rights reserved.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:ml-8"
          >
            <h4 className="text-lg font-semibold mb-4 text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-green-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-white">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-to-r from-green-400 to-blue-500 transition-all"
                  whileHover={{ y: -3 }}
                >
                  {social.isImage ? (
                    <img
                      src={social.icon}
                      alt={social.name}
                      className="w-5 h-5 object-contain"
                    />
                  ) : (
                    <span className="text-gray-300 hover:text-white">
                      {social.name[0]}
                    </span>
                  )}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p>Designed and built with ❤️ using React and Tailwind CSS</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
