import { motion } from "framer-motion";

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-10 left-10 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#f6a30e]/30 via-[#f6a30e]/10 to-transparent blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 100, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-1/4 right-20 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-purple-500/20 via-purple-500/10 to-transparent blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -80, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute bottom-20 left-1/4 w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-blue-500/20 via-blue-500/10 to-transparent blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-10 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-tl from-pink-500/15 via-pink-500/5 to-transparent blur-3xl"
      />

      {/* Animated geometric shapes */}
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/3 left-1/3 w-32 h-32 border-2 border-[#f6a30e]/20 rounded-3xl"
        style={{ transform: "rotate(45deg)" }}
      />

      <motion.div
        animate={{
          rotate: [360, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 right-1/3 w-24 h-24 border-2 border-purple-500/20"
      />

      <motion.div
        animate={{
          rotate: [0, -360],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-1/3 right-1/4 w-40 h-40 border-2 border-blue-500/15 rounded-full"
      />

      <motion.div
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-1/4 left-1/4 w-20 h-20 border-2 border-pink-500/20 rounded-2xl"
      />

      {/* Floating dots/particles */}
      <motion.div
        animate={{
          y: [0, -100, 0],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/4 w-2 h-2 bg-[#f6a30e] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, -80, 0],
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-1/3 right-1/3 w-3 h-3 bg-purple-400 rounded-full"
      />

      <motion.div
        animate={{
          y: [0, -120, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 bg-blue-400 rounded-full"
      />

      <motion.div
        animate={{
          y: [0, -90, 0],
          opacity: [0.4, 0.9, 0.4],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute top-2/3 right-1/4 w-2 h-2 bg-pink-400 rounded-full"
      />

      {/* Animated lines */}
      <motion.div
        animate={{
          scaleX: [0.8, 1.2, 0.8],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f6a30e]/30 to-transparent"
      />

      <motion.div
        animate={{
          scaleX: [1, 1.3, 1],
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"
      />

      {/* Grid pattern with animation */}
      <motion.div
        animate={{
          opacity: [0.02, 0.05, 0.02],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(245, 158, 11, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245, 158, 11, 0.1) 1px, transparent 1px),
            linear-gradient(rgba(139, 92, 246, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 100px 100px, 50px 50px, 50px 50px',
          backgroundPosition: '0 0, 0 0, 0 0, 0 0',
        }}
      />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-[#070707]/50 to-[#070707]" />
    </div>
  );
};

export default AnimatedBackground;
