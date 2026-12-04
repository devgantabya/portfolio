import { motion } from "framer-motion";
import { FiArrowRight, FiCode, FiZap, FiTarget } from "react-icons/fi";

const Devtrop = () => {
  return (
    <section className="relative py-20 lg:py-24 bg-[#050505] overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#f6a30e]/10 blur-[150px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="h-px w-12 bg-gradient-to-r from-[#f6a30e] to-transparent" />
            <span className="uppercase tracking-[0.4em] text-[10px] font-bold text-[#f6a30e]">
              Co-Founder
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tighter mb-6"
          >
            BUILDING WITH{" "}
            <span className="text-gradient bg-gradient-to-r from-[#f6a30e] via-[#f6a30e] to-[#f6a30e] bg-clip-text text-transparent">
              DEVTROP
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-base sm:text-lg max-w-3xl leading-relaxed"
          >
            Devtrop is a <span className="text-[#f6a30e] font-semibold">full-stack web and SaaS engineering studio</span>. 
            We partner with ambitious product teams to turn roadmaps into production-grade software — 
            <span className="text-white font-semibold"> on time, without cutting corners</span>.
          </motion.p>
        </div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {/* Card 1 */}
          <div className="group relative bg-white/[0.02] border border-white/5 rounded-2xl p-8 transition-colors duration-300">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f6a30e] to-[#f6a30e] flex items-center justify-center mb-6 transition-colors duration-300">
                <FiCode className="text-black" size={24} />
              </div>
              <h3 className="text-white font-black text-xl mb-3 md:group-hover:text-[#f6a30e] transition-colors">
                Full-Stack Expertise
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                End-to-end development from frontend to backend, database to deployment.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative bg-white/[0.02] border border-white/5 rounded-2xl p-8 transition-colors duration-300">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <FiZap className="text-white" size={24} />
              </div>
              <h3 className="text-white font-black text-xl mb-3 md:group-hover:text-[#f6a30e] transition-colors">
                Production-Grade
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Scalable, maintainable code that's built for real-world demands.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative bg-white/[0.02] border border-white/5 rounded-2xl p-8 transition-colors duration-300">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <FiTarget className="text-white" size={24} />
              </div>
              <h3 className="text-white font-black text-xl mb-3 md:group-hover:text-[#f6a30e] transition-colors">
                On-Time Delivery
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Committed to deadlines without compromising on quality or standards.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex justify-center"
        >
          <a
            href="https://devtrop.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#f6a30e] to-[#f6a30e] md:hover:from-[#f6a30e] md:hover:to-[#f6a30e] text-black font-bold text-sm uppercase tracking-wider rounded-xl transition-colors duration-300 relative overflow-hidden"
          >
            <span className="relative z-10">Visit Devtrop</span>
            <FiArrowRight className="relative z-10 md:group-hover:translate-x-1 transition-transform duration-300" size={18} />
            <div className="absolute inset-0 bg-white opacity-0 md:group-hover:opacity-20 transition-opacity duration-300"></div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Devtrop;
