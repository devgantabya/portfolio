import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import myImage from "../../assets/profilee.png";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import GalaxyStars from "./GalaxyStars";

const roles = [
  "Full-Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "MERN Stack Specialist",
  "WordPress Developer",
];

const Banner = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    if (charIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 80);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCharIndex(0);
        setDisplayText("");
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 1500);

      return () => clearTimeout(timeout);
    }
  }, [charIndex, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-[#070707] overflow-hidden"
    >
      {/* Three.js Galaxy/Stars Background */}
      <GalaxyStars />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid md:grid-cols-2 gap-16 items-center z-10" style={{ zIndex: 10 }}>
        {/* Left Content */}
        <div className="text-center md:text-left space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 justify-center md:justify-start"
          >
            <span className="h-px w-10 bg-gradient-to-r from-[#f6a30e] to-transparent"></span>
            <span className="text-[#f6a30e] text-xs tracking-[0.4em] uppercase font-semibold">
              Welcome to my portfolio
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Hi, I'm{" "}
              <span className="text-gradient bg-gradient-to-r from-[#f6a30e] via-[#f6a30e] to-[#f6a30e] bg-clip-text text-transparent animate-gradient">
                Gantabya
              </span>
            </h1>
          </motion.div>

          <motion.div 
            className="h-12 flex items-center justify-center md:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-zinc-300 uppercase tracking-wide">
              {displayText}
              <span className="inline-block w-1 h-8 bg-[#f6a30e] ml-1 animate-pulse"></span>
            </p>
          </motion.div>

          <motion.p 
            className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed mx-auto md:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            I build modern, responsive and scalable web applications using the
            MERN stack with strong focus on{" "}
            <span className="text-[#f6a30e] font-semibold">clean UI</span> and{" "}
            <span className="text-[#f6a30e] font-semibold">performance</span>.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-5 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a
              href="/resume/Gantabya_Kumar_Bayda_Resume.pdf"
              download
              className="group relative flex items-center gap-3 px-8 py-4 rounded-xl text-black font-bold bg-gradient-to-r from-[#f6a30e] to-[#f6a30e] hover:from-[#f6a30e] hover:to-[#f6a30e] transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] overflow-hidden"
            >
              <span className="relative z-10 uppercase tracking-wider text-sm">Download Resume</span>
              <FiDownload className="relative z-10" size={18} />
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </a>

            <a
              href="#contact"
              className="group flex items-center gap-3 px-8 py-4 border-2 border-[#f6a30e]/30 text-white text-sm font-bold uppercase tracking-wider rounded-xl hover:bg-[#f6a30e]/10 transition-colors duration-300"
            >
              Let's Talk
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={18} />
            </a>
          </motion.div>

          <motion.div
            className="flex gap-6 justify-center md:justify-start pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <a
              href="https://github.com/devgantabya"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-[#f6a30e] transition-colors text-xs uppercase tracking-[0.2em] font-semibold"
            >
              GitHub
            </a>
            <span className="text-zinc-800">|</span>
            <a
              href="https://www.linkedin.com/in/devgantabya/"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-[#f6a30e] transition-colors text-xs uppercase tracking-[0.2em] font-semibold"
            >
              LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Right Image - Animated Gradient Border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center md:justify-end items-start mt-8"
        >
          <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[420px] lg:h-[420px]">
            {/* Animated gradient border - stationary with color loop */}
            <div 
              className="absolute inset-0 rounded-3xl p-[4px] shadow-2xl"
              style={{
                background: 'linear-gradient(90deg, #f6a30e, #ef4444, #8b5cf6, #3b82f6, #10b981, #f6a30e)',
                backgroundSize: '400% 100%',
                animation: 'gradientShift 5s ease-in-out infinite'
              }}
            >
              <style>{`
                @keyframes gradientShift {
                  0%, 100% {
                    background-position: 0% 50%;
                  }
                  50% {
                    background-position: 100% 50%;
                  }
                }
              `}</style>
              
              {/* Inner container with image */}
              <div className="w-full h-full rounded-3xl bg-zinc-900 overflow-hidden">
                <img
                  src={myImage}
                  alt="Gantabya"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Energetic floating particles/bubbles */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                x: [0, 5, 0],
                opacity: [0.6, 1, 0.6],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-4 h-4 rounded-full bg-[#f6a30e] shadow-lg shadow-[#f6a30e]/50"
            ></motion.div>
            <motion.div
              animate={{ 
                y: [0, 12, 0],
                x: [0, -5, 0],
                opacity: [0.6, 1, 0.6],
                scale: [1, 1.3, 1]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="absolute top-1/4 -left-5 w-3 h-3 rounded-full bg-purple-400 shadow-lg shadow-purple-400/50"
            ></motion.div>
            <motion.div
              animate={{ 
                y: [0, -18, 0],
                x: [0, -3, 0],
                opacity: [0.6, 1, 0.6],
                scale: [1, 1.4, 1]
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              className="absolute bottom-1/3 -right-5 w-3 h-3 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50"
            ></motion.div>
            <motion.div
              animate={{ 
                y: [0, 10, 0],
                x: [0, 4, 0],
                opacity: [0.6, 1, 0.6],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/4 -left-4 w-2.5 h-2.5 rounded-full bg-pink-400 shadow-lg shadow-pink-400/50"
            ></motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;