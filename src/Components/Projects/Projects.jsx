import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router";

const projectList = [
  {
    id: 1,
    name: "Rise Together",
    tech: ["NestJS", "NextJS", "ExpressJS", "Typescript", "PostgreSQL", "Prisma", "Zod", "CI/CD"],
    image: "/projects/risetogether.png",
    frontend: "",
    backend: "",
    live: "https://www.risetogetherbd.com/",
    description: "Company website. Worked as a Full Stack Developer.",
    featured: true,
  },
  {
    id: 2,
    name: "Feletrip",
    tech: ["ExpressJS", "Typescript", "PostgreSQL", "Prisma", "Zod", "CI/CD", "Swagger"],
    image: "/projects/feletrip.png",
    frontend: "",
    backend: "",
    live: "https://www.feletrip.com/",
    description: "A travel booking system. Worked as a Backend Developer.",
    featured: true,
  },
  {
    id: 3,
    name: "Biponiq",
    tech: ["ExpressJS", "Typescript", "PostgreSQL", "Prisma", "Redis", "Zod", "CI/CD", "Swagger", "AI Chatbot"],
    image: "/projects/biponiq.png",
    frontend: "",
    backend: "",
    live: "https://biponiq.com/",
    description: "An E-commerce platform. Worked as a Backend Developer.",
    featured: true,
  },
  {
    id: 4,
    name: "Uparzo",
    tech: ["ExpressJS", "Typescript", "PostgreSQL", "Prisma", "Redis", "Zod", "CI/CD", "Swagger", "Docker"],
    image: "/projects/uparzo.png",
    frontend: "",
    backend: "",
    live: "https://uparzo.com/",
    description: "An E-commerce platform. Worked as a Backend Developer.",
    featured: true,
  },
  {
    id: 5,
    name: "Hero App Store",
    tech: ["React.js", "Recharts", "Node.js"],
    image: "/projects/hero-app-screenshot.png",
    frontend: "https://github.com/devgantabya/Hero-App-Store.git",
    backend: "https://github.com/devgantabya/Hero-App-Store.git",
    live: "https://my-hero-app-store.netlify.app/",
    description:
      "Data-driven dashboard with interactive charts and high-performance filtering.",
    featured: false,
  },
  {
    id: 6,
    name: "GreenNest Store",
    tech: ["React.js", "Tailwind", "Firebase", "DaisyUI"],
    image: "/projects/greennest-store-screenshot.png",
    frontend: "https://github.com/devgantabya/greennest-store.git",
    backend: "https://github.com/devgantabya/greennest-store.git",
    live: "https://greennest-store.netlify.app/",
    description:
      "A premium e-commerce experience for plant enthusiasts with seamless Firebase integration.",
    featured: false,
  },
];


const Projects = () => {
  // Filter only featured projects
  const featuredProjects = projectList.filter(project => project.featured);

  return (
    <section
      id="projects"
      className="bg-[#030303] py-24 relative overflow-hidden"
    >
      {/* Enhanced background effects */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#f6a30e]/10 blur-[150px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#f6a30e] to-transparent" />
            <span className="uppercase tracking-[0.4em] text-[10px] font-bold text-[#f6a30e]">
              Selected Works
            </span>
            <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#f6a30e] to-transparent" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tighter mb-4"
          >
            FEATURED{" "}
            <span className="text-gradient bg-gradient-to-r from-[#f6a30e] via-[#f6a30e] to-[#f6a30e] bg-clip-text text-transparent">
              PROJECTS
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 text-base max-w-2xl mx-auto"
          >
            Showcasing my best work in full-stack development, backend architecture, and modern web applications
          </motion.p>
        </div>

        {/* Enhanced Projects Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <AnimatePresence mode="popLayout">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col"
              >
                {/* Enhanced Image Container */}
                <div className="relative w-full rounded-3xl overflow-hidden border-2 border-zinc-800 bg-gradient-to-br from-zinc-900 to-black mb-6 transition-colors duration-500 shadow-2xl">
                  {/* Featured Badge */}
                  <div className="absolute top-4 left-4 z-10 px-4 py-2 rounded-xl bg-gradient-to-r from-[#f6a30e] to-[#f6a30e] backdrop-blur-sm">
                    <span className="text-[9px] text-black font-bold uppercase tracking-widest">
                      Featured
                    </span>
                  </div>

                  {/* Image */}
                  <div className="w-full h-[320px] bg-zinc-900 flex items-center justify-center overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-contain transition-all duration-500"
                    />
                  </div>

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Enhanced overlay with actions */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="p-5 bg-gradient-to-r from-[#f6a30e] to-[#f6a30e] rounded-2xl text-black hover:from-[#f6a30e] hover:to-[#f6a30e] transition-colors z-10"
                    >
                      <FaExternalLinkAlt size={22} />
                    </a>
                    {project.frontend && (
                      <a
                        href={project.frontend}
                        target="_blank"
                        rel="noreferrer"
                        className="p-5 backdrop-blur-md bg-white/10 rounded-2xl text-white border-2 border-white/20 hover:bg-white/20 hover:border-white/40 transition-colors z-10"
                      >
                        <FaGithub size={22} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Enhanced Content Section */}
                <div className="space-y-4 flex-grow flex flex-col">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#f6a30e] transition-colors duration-300 mb-3">
                      {project.name}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Enhanced Tech Pills */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-[9px] uppercase tracking-widest font-bold text-zinc-400 border border-zinc-800 px-4 py-2 rounded-lg bg-zinc-900/50 hover:bg-zinc-800 hover:border-[#f6a30e]/30 hover:text-[#f6a30e] transition-all cursor-default"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Projects Button */}
        <motion.div 
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link
            to="/projects"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#f6a30e] to-[#f6a30e] hover:from-[#f6a30e] hover:to-[#f6a30e] text-black font-bold text-sm uppercase tracking-wider rounded-xl transition-colors duration-300 relative overflow-hidden"
          >
            <span className="relative z-10">View All Projects</span>
            <FiArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" size={18} />
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
