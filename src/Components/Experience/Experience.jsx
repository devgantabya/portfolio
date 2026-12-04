import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaBriefcase, FaCode } from "react-icons/fa";

const projects = [
  {
    name: "Biponiq",
    role: "Backend Developer",
    url: "https://biponiq.com/",
    description: "E-commerce platform backend development",
  },
  {
    name: "Feletrip",
    role: "Backend Developer",
    url: "https://www.feletrip.com/",
    description: "Travel booking system backend",
  },
  {
    name: "Uparzo",
    role: "Backend Developer",
    url: "https://uparzo.com/",
    description: "Service platform backend infrastructure",
  },
  {
    name: "ObeoRooms",
    role: "Backend Developer",
    url: "https://www.obeorooms.com/",
    description: "Hotel booking platform backend",
  },
  {
    name: "Rise Together",
    role: "Full Stack Developer",
    url: "https://www.risetogetherbd.com/",
    description: "Company website - Full stack development",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-[#050505] py-24 relative overflow-hidden"
    >
      {/* Enhanced background effects */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-[#f6a30e]/10 blur-[150px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="h-px w-12 bg-gradient-to-r from-[#f6a30e] to-transparent" />
              <span className="uppercase tracking-[0.4em] text-[10px] font-bold text-[#f6a30e]">
                Professional Journey
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-black text-white tracking-tighter"
            >
              WORK{" "}
              <span className="text-gradient bg-gradient-to-r from-zinc-500 to-zinc-700 bg-clip-text text-transparent italic font-serif">
                EXPERIENCE.
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-zinc-500 text-sm max-w-xs leading-relaxed font-light"
          >
            Currently working as a{" "}
            <span className="text-[#f6a30e] font-semibold">Backend Intern</span>{" "}
            at RiseTogetherBD, contributing to multiple live projects.
          </motion.div>
        </div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="glass-effect border-2 border-white/10 rounded-3xl p-8 md:p-12 transition-colors duration-500 relative overflow-hidden group">
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
              {/* Company Icon */}
              <div
                className="h-20 w-20 rounded-2xl bg-gradient-to-br from-[#f6a30e] to-[#f6a30e] flex items-center justify-center text-black shadow-lg flex-shrink-0"
              >
                <FaBriefcase size={32} />
              </div>

              {/* Content */}
              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
                      Backend Developer Intern
                    </h3>
                    <p className="text-[#f6a30e] font-semibold text-lg">
                      RiseTogetherBD
                    </p>
                  </div>
                </div>

                <p className="text-zinc-400 text-base leading-relaxed mb-6">
                  Contributing to backend development across multiple production
                  projects, focusing on API development, database optimization,
                  and system architecture.
                </p>

                <div className="flex items-center gap-3 mb-8">
                  <FaCode className="text-[#f6a30e]" size={20} />
                  <p className="text-white font-semibold text-sm">
                    Collaborated on 5 Live Projects
                  </p>
                </div>

                {/* Projects Grid */}
                <div className="space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500 mb-4 flex items-center gap-3">
                    <span className="h-px w-6 bg-[#f6a30e]"></span>
                    Projects Contributed
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {projects.map((project, index) => (
                      <motion.a
                        key={index}
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group/project glass-effect border border-white/5 rounded-xl p-4 transition-colors duration-300"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-grow">
                            <h4 className="text-white font-bold text-sm mb-1 md:group-hover/project:text-[#f6a30e] transition-colors">
                              {project.name}
                            </h4>
                            <p className="text-zinc-600 text-xs uppercase tracking-wider font-semibold mb-2">
                              {project.role}
                            </p>
                            <p className="text-zinc-500 text-xs leading-relaxed">
                              {project.description}
                            </p>
                          </div>
                          <FaExternalLinkAlt
                            className="text-zinc-600 md:group-hover/project:text-[#f6a30e] transition-colors flex-shrink-0 mt-1"
                            size={14}
                          />
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
