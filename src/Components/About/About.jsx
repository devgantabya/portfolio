import { motion } from "framer-motion";
import { FaCode, FaServer, FaDatabase, FaLaptopCode, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router";

const highlights = [
  {
    icon: <FaCode size={24} />,
    title: "Full Stack",
    description: "MERN Stack Developer",
  },
  {
    icon: <FaServer size={24} />,
    title: "Backend",
    description: "API & Server Development",
  },
  {
    icon: <FaDatabase size={24} />,
    title: "Database",
    description: "SQL & NoSQL Expert",
  },
  {
    icon: <FaLaptopCode size={24} />,
    title: "Frontend",
    description: "Modern UI/UX Design",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Enhanced decorative background glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-[#f6a30e]/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 gap-4"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect border-2 border-white/10 rounded-3xl p-8 transition-colors duration-500 group relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="text-[#f6a30e] mb-4 transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-white font-black text-lg mb-2 md:group-hover:text-[#f6a30e] transition-colors">
                  {item.title}
                </h3>
                <p className="text-zinc-500 text-xs uppercase tracking-wider font-semibold">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Text Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-12 bg-gradient-to-r from-[#f6a30e] to-transparent" />
            <span className="uppercase tracking-[0.4em] text-[11px] font-bold text-[#f6a30e]">
              Personal Info
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-8">
            Engineering Digital <br />
            <span className="text-gradient bg-gradient-to-r from-zinc-500 to-zinc-700 bg-clip-text text-transparent italic font-serif">Solutions.</span>
          </h2>

          <div className="space-y-6 text-zinc-400 text-lg font-light leading-relaxed">
            <p>
              I'm <span className="text-white font-semibold">Gantabya Kumar Bayda</span>, a 
              <span className="text-[#f6a30e] font-normal"> Full-Stack Developer</span> specializing in the 
              MERN stack and backend architecture. I transform complex technical challenges into 
              elegant, scalable solutions.
            </p>
            <p>
              With expertise in <span className="text-zinc-200">Node.js, Express, TypeScript, and PostgreSQL</span>, 
              I build production-grade applications that prioritize performance, security, and maintainability.
            </p>
          </div>

          {/* Know More Button */}
          <div className="mt-10">
            <Link
              to="/about"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/[0.02] border-2 border-white/10 rounded-2xl text-white font-bold text-sm uppercase tracking-wider md:hover:text-[#f6a30e] transition-colors duration-300 group"
            >
              <span>Know More</span>
              <FaArrowRight className="md:group-hover:translate-x-1 transition-transform" size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
