import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

// Validation Schema
const contactSchema = z.object({
  from_name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name is too long"),
  from_email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(500, "Message is too long"),
});

const Contact = () => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    mode: "onChange", // Validate on change
  });

  const onSubmit = (data) => {
    setLoading(true);
    
    // Send email to you (the owner)
    emailjs
      .send(
        "service_tnf9mfq",
        "template_1qdf3ln",
        {
          from_name: data.from_name,
          from_email: data.from_email,
          message: data.message,
        },
        "upXGS-lxr3vSwew5l"
      )
      .then(
        (result) => {
          
          // Send auto-reply to the user
          const formData = {
            to_name: data.from_name,
            to_email: data.from_email,
            from_name: "Gantabya Kumar Bayda",
            original_message: data.message,
          };

          // Send auto-reply email using emailjs.send
          emailjs
            .send(
              "service_tnf9mfq",
              "template_p50870o", // You'll need to create this template in EmailJS
              formData,
              "upXGS-lxr3vSwew5l"
            )
            .then(
              (autoReplyResult) => {
              },
              (autoReplyError) => {
                console.error("Auto-reply failed:", autoReplyError.text);
                // Don't show error to user if auto-reply fails
              }
            );

          setStatus({
            type: "success",
            message: "Message sent successfully! Check your email (including spam/junk folder) for confirmation.",
          });
          reset();
          setLoading(false);
          setTimeout(() => setStatus(null), 5000);
        },
        (error) => {
          console.error("Email send error:", error.text);
          setStatus({
            type: "error",
            message: "Failed to send. Please try again or use WhatsApp.",
          });
          setLoading(false);
          setTimeout(() => setStatus(null), 5000);
        }
      );
  };

  return (
    <section
      id="contact"
      className="bg-[#030303] py-24 relative overflow-hidden"
    >
      {/* Enhanced background effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#f6a30e]/10 blur-[150px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        {/* Enhanced Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gradient-to-r from-[#f6a30e] to-transparent" />
              <span className="uppercase tracking-[0.4em] text-[10px] font-bold text-[#f6a30e]">
                Contact
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
              LET'S START A{" "}
              <span className="text-gradient bg-gradient-to-r from-zinc-500 to-zinc-700 bg-clip-text text-transparent italic font-serif">PROJECT.</span>
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          {/* Enhanced Left: Info Grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-white text-[11px] uppercase tracking-[0.3em] font-bold mb-8 flex items-center gap-3">
                <span className="h-px w-6 bg-[#f6a30e]"></span>
                Contact Details
              </h3>
              <div className="space-y-6">
                <div 
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="h-14 w-14 rounded-2xl glass-effect border border-white/10 flex items-center justify-center text-[#f6a30e] transition-colors duration-300">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-[9px] uppercase tracking-widest font-bold mb-1">
                      Email
                    </p>
                    <p className="text-zinc-200 text-sm font-medium">
                      gantabyakumarbayda@gmail.com
                    </p>
                  </div>
                </div>

                <div 
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="h-14 w-14 rounded-2xl glass-effect border border-white/10 flex items-center justify-center text-[#f6a30e] transition-colors duration-300">
                    <FaWhatsapp size={20} />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-[9px] uppercase tracking-widest font-bold mb-1">
                      WhatsApp
                    </p>
                    <p className="text-zinc-200 text-sm font-medium">+880 1405346891</p>
                  </div>
                </div>

                <div 
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="h-14 w-14 rounded-2xl glass-effect border border-white/10 flex items-center justify-center text-[#f6a30e] transition-colors duration-300">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-[9px] uppercase tracking-widest font-bold mb-1">
                      Location
                    </p>
                    <p className="text-zinc-200 text-sm font-medium">Khulna, Bangladesh</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5">
              <h3 className="text-white text-[11px] uppercase tracking-[0.3em] font-bold mb-6 flex items-center gap-3">
                <span className="h-px w-6 bg-[#f6a30e]"></span>
                Social Links
              </h3>
              <div className="flex gap-4">
                {[
                  {
                    icon: <FaGithub />,
                    link: "https://github.com/devgantabya",
                  },
                  {
                    icon: <FaLinkedin />,
                    link: "https://www.linkedin.com/in/devgantabya/",
                  },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.link}
                    target="_blank"
                    rel="noreferrer"
                    className="h-12 w-12 rounded-2xl glass-effect border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#f6a30e] hover:bg-[#f6a30e]/10 transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Enhanced Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-effect border-2 border-white/5 rounded-3xl p-8 md:p-12 backdrop-blur-sm transition-colors duration-500"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1 flex items-center gap-2">
                  <span className="h-px w-3 bg-[#f6a30e]"></span>
                  Name
                </label>
                <input
                  type="text"
                  {...register("from_name")}
                  placeholder="Enter your name"
                  className={`w-full px-6 py-4 rounded-2xl bg-white/5 border-2 ${
                    errors.from_name ? "border-red-500" : "border-white/10"
                  } text-white focus:border-[#f6a30e] focus:outline-none transition-colors placeholder:text-zinc-700`}
                />
                {errors.from_name && (
                  <p className="text-red-500 text-xs mt-1 ml-1 font-medium">
                    {errors.from_name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1 flex items-center gap-2">
                  <span className="h-px w-3 bg-[#f6a30e]"></span>
                  Email
                </label>
                <input
                  type="email"
                  {...register("from_email")}
                  placeholder="example@gmail.com"
                  className={`w-full px-6 py-4 rounded-2xl bg-white/5 border-2 ${
                    errors.from_email ? "border-red-500" : "border-white/10"
                  } text-white focus:border-[#f6a30e] focus:outline-none transition-colors placeholder:text-zinc-700`}
                />
                {errors.from_email && (
                  <p className="text-red-500 text-xs mt-1 ml-1 font-medium">
                    {errors.from_email.message}
                  </p>
                )}
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1 flex items-center gap-2">
                  <span className="h-px w-3 bg-[#f6a30e]"></span>
                  Message
                </label>
                <textarea
                  rows="5"
                  {...register("message")}
                  placeholder="How can I help you?"
                  className={`w-full px-6 py-4 rounded-2xl bg-white/5 border-2 ${
                    errors.message ? "border-red-500" : "border-white/10"
                  } text-white focus:border-[#f6a30e] focus:outline-none transition-colors resize-none placeholder:text-zinc-700`}
                ></textarea>
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1 ml-1 font-medium">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <div className="md:col-span-2 flex flex-col items-center gap-4 mt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full py-5 bg-gradient-to-r from-[#f6a30e] to-[#f6a30e] hover:from-[#f6a30e] hover:to-[#f6a30e] text-black font-black uppercase tracking-[0.3em] text-xs rounded-2xl transition-colors disabled:opacity-50 flex items-center justify-center gap-3 overflow-hidden relative"
                >
                  <span className="relative z-10">
                    {loading ? "Sending..." : "Send Discovery Message"}
                  </span>
                  <FiArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" size={18} />
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </button>

                {status && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-[10px] font-bold uppercase tracking-widest ${status.type === "success" ? "text-emerald-500" : "text-red-500"}`}
                  >
                    {status.message}
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
