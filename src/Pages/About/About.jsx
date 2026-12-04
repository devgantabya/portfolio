import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaCalendarAlt, FaBriefcase, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router";

const AboutPage = () => {
  return (
    <div className="bg-[#030303] min-h-screen">
      {/* Background Effects */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-[#f6a30e]/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full" />
      </div>

      <section className="py-16 sm:py-20 md:py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8 md:mb-12"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-[#f6a30e] transition-colors group"
            >
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-semibold">Back to Home</span>
            </Link>
          </motion.div>

          {/* Header */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="h-px w-12 bg-gradient-to-r from-[#f6a30e] to-transparent" />
              <span className="uppercase tracking-[0.4em] text-[10px] font-bold text-[#f6a30e]">
                Get to Know Me
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tighter"
            >
              ABOUT{" "}
              <span className="text-gradient bg-gradient-to-r from-zinc-500 to-zinc-700 bg-clip-text text-transparent italic font-serif">
                ME.
              </span>
            </motion.h1>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            {/* Left Column - Personal Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Introduction */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-8">
                <h2 className="text-2xl font-black text-white mb-6">Who I Am</h2>
                <div className="space-y-4 text-zinc-400 leading-relaxed">
                  <p>
                    Hi! I'm <span className="text-white font-semibold">Gantabya Kumar Bayda</span>, 
                    a passionate Full-Stack Developer from Khulna, Bangladesh. I specialize in building 
                    modern web applications with a strong focus on backend architecture and scalable solutions.
                  </p>
                  <p>
                    I'm currently working as a <span className="text-[#f6a30e] font-semibold">Backend Developer Intern</span> at 
                    RiseTogetherBD, where I contribute to multiple production projects, focusing on API development, 
                    database optimization, and system architecture.
                  </p>
                  <p>
                    As a <span className="text-[#f6a30e] font-semibold">Co-Founder of Devtrop</span>, I partner with 
                    ambitious product teams to turn roadmaps into production-grade software. We believe in delivering 
                    quality work on time, without cutting corners.
                  </p>
                </div>
              </div>

              {/* What I Do */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-8">
                <h2 className="text-2xl font-black text-white mb-6">What I Do</h2>
                <div className="space-y-4 text-zinc-400 leading-relaxed">
                  <p>
                    I transform complex technical challenges into elegant, scalable solutions. My expertise spans 
                    across the entire web development stack, with particular strength in:
                  </p>
                  <ul className="space-y-3 ml-4">
                    <li className="flex items-start gap-3">
                      <span className="text-[#f6a30e] mt-1">▹</span>
                      <span><span className="text-white font-semibold">Backend Development:</span> Building robust APIs with Node.js, Express, NestJS, and implementing secure authentication & authorization systems</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#f6a30e] mt-1">▹</span>
                      <span><span className="text-white font-semibold">Database Design:</span> Architecting efficient database schemas with PostgreSQL, MongoDB, Redis, and Prisma ORM</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#f6a30e] mt-1">▹</span>
                      <span><span className="text-white font-semibold">Frontend Development:</span> Creating responsive, performant UIs with React, Next.js, and modern CSS frameworks</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#f6a30e] mt-1">▹</span>
                      <span><span className="text-white font-semibold">DevOps & Deployment:</span> Setting up CI/CD pipelines, Docker containerization, and cloud deployments</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* My Journey */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-8">
                <h2 className="text-2xl font-black text-white mb-6">My Journey</h2>
                <div className="space-y-4 text-zinc-400 leading-relaxed">
                  <p>
                    My journey into software development began with a fascination for problem-solving and logical thinking 
                    during my Bachelor's degree in Mathematics at National University. This mathematical foundation has been 
                    invaluable in approaching complex algorithmic challenges.
                  </p>
                  <p>
                    I've had the opportunity to work on diverse projects ranging from e-commerce platforms like 
                    Biponiq and Uparzo, to travel booking systems like Feletrip, and hotel management platforms like ObeoRooms. 
                    Each project has taught me valuable lessons about scalability, performance optimization, and clean code architecture.
                  </p>
                  <p>
                    Currently, I'm expanding my skills in TypeScript, cloud technologies, and microservices architecture 
                    while contributing to open-source projects and building innovative solutions with Devtrop.
                  </p>
                </div>
              </div>

              {/* Beyond Code */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-8">
                <h2 className="text-2xl font-black text-white mb-6">Beyond Code</h2>
                <div className="space-y-4 text-zinc-400 leading-relaxed">
                  <p>
                    When I'm not coding, I enjoy exploring new technologies, reading technical blogs, and contributing 
                    to the developer community. I believe in continuous learning and staying updated with the latest 
                    industry trends and best practices.
                  </p>
                  <p>
                    I'm passionate about mentoring aspiring developers and sharing knowledge through my work. 
                    Building meaningful connections and collaborating with talented individuals drives me to 
                    keep pushing boundaries.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Personal Details Card */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 sticky top-24">
                <h3 className="text-lg font-black text-white mb-6">Quick Info</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <FaMapMarkerAlt className="text-[#f6a30e] mt-1 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-500 font-bold mb-1">Location</p>
                      <p className="text-white text-sm">Khulna, Bangladesh</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <FaBriefcase className="text-[#f6a30e] mt-1 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-500 font-bold mb-1">Current Role</p>
                      <p className="text-white text-sm">Backend Developer Intern</p>
                      <p className="text-zinc-500 text-xs">RiseTogetherBD</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <FaCalendarAlt className="text-[#f6a30e] mt-1 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-500 font-bold mb-1">Experience</p>
                      <p className="text-white text-sm">1.5+ Years</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <FaEnvelope className="text-[#f6a30e] mt-1 flex-shrink-0" size={18} />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-500 font-bold mb-1">Email</p>
                      <a 
                        href="mailto:gantabyakumarbayda@gmail.com" 
                        className="text-white text-sm hover:text-[#f6a30e] transition-colors break-all"
                      >
                        gantabyakumarbayda@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                  <p className="text-xs uppercase tracking-wider text-zinc-500 font-bold mb-4">Connect</p>
                  <div className="flex gap-3">
                    <a
                      href="https://github.com/devgantabya"
                      target="_blank"
                      rel="noreferrer"
                      className="h-10 w-10 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#f6a30e] hover:bg-[#f6a30e]/10 transition-colors"
                    >
                      <FaGithub size={18} />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/devgantabya/"
                      target="_blank"
                      rel="noreferrer"
                      className="h-10 w-10 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#f6a30e] hover:bg-[#f6a30e]/10 transition-colors"
                    >
                      <FaLinkedin size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
