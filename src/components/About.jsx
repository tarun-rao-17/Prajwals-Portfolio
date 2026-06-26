import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import SectionWrapper from "../hoc/SectionWrapper";
import prajwal from "../assets/prajwal.jpeg"; // Importing the image for the About section

// ─── Section Heading helper ────────────────────────────────────────────────────
export const SectionHeading = ({ overline, title, subtitle }) => (
  <motion.div variants={textVariant()} className="mb-12">
    <p className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-3">{overline}</p>
    <h2 className="text-4xl sm:text-5xl font-black text-white font-[Outfit] leading-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-3xl leading-relaxed">{subtitle}</p>
    )}
  </motion.div>
);

// ─── Service Card ──────────────────────────────────────────────────────────────
const ServiceCard = ({ index, title, icon, description }) => (
  <Tilt className="flex-1 min-w-[220px] max-w-[280px] flex">
    <motion.div
      variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
      className="w-full h-full glass-card rounded-2xl p-6 group hover:border-purple-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 flex flex-col"
    >
      {/* Icon circle */}
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 shrink-0">
        {icon}
      </div>
      <h3 className="text-white font-bold text-lg mb-2 font-[Outfit]">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed flex-grow">{description}</p>

      {/* Hover accent line */}
      <div className="mt-4 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 rounded-full shrink-0" />
    </motion.div>
  </Tilt>
);

// ─── About Section ─────────────────────────────────────────────────────────────
const About = () => (
  <>
    <SectionHeading
      overline="Introduction"
      title={<>About <span className="gradient-text">Me</span></>}
      subtitle="I'm Prajwal N — a passionate content writer and video editor who believes every brand has a story worth telling. With a sharp eye for detail and a flair for narrative, I help businesses cut through the noise with content that converts."
    />

    {/* Bio + Visual */}
    <div className="flex flex-col lg:flex-row gap-12 mb-16 items-center">
      {/* Text block */}
      <motion.div
        variants={fadeIn("right", "tween", 0.2, 1)}
        className="flex-1 space-y-4 text-gray-300 text-base leading-relaxed"
      >
        <p>
          🎬 <span className="text-white font-semibold">Video Editing</span> — I work across Adobe Premiere Pro and After Effects to produce cinematic, brand-aligned videos for YouTube creators, startups, and marketing teams.
        </p>
        <p>
          ✍️ <span className="text-white font-semibold">Content Writing</span> — Versatile ad scriptwriter specializing in crafting humorous, feel-good, and emotionally resonant copy that connects brands deeply with their audiences.
        </p>
        <p>
          🎯 <span className="text-white font-semibold">Direction</span> — Versatile director specialized in crafting impactful, memorable stories across both long-form cinema and rapid-delivery short-format content
        </p>
        <div className="pt-4">
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-purple-500/20"
          >
            Work With Me →
          </button>
        </div>
      </motion.div>

      {/* Decorative visual - Camera HUD Theme */}
      <motion.div
        variants={fadeIn("left", "tween", 0.3, 1)}
        className="flex-shrink-0 relative w-72 h-72 lg:w-80 lg:h-80 group"
      >
        {/* Camera Focus Brackets */}
        <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-purple-500/60 transition-all duration-300 group-hover:-translate-x-2 group-hover:-translate-y-2" />
        <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-purple-500/60 transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2" />
        <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-purple-500/60 transition-all duration-300 group-hover:-translate-x-2 group-hover:translate-y-2" />
        <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-purple-500/60 transition-all duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />

        {/* REC Indicator */}
        <div className="absolute -top-3 left-6 flex items-center gap-2 z-10 bg-[#050816] px-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-red-500 text-xs font-bold tracking-widest font-mono">REC</span>
        </div>

        {/* Timecode */}
        <div className="absolute -bottom-3 right-6 z-10 bg-[#050816] px-2 text-purple-400/80 text-xs font-mono">
          00:12:45:08
        </div>

        {/* Content inside (Image) */}
        <div className="absolute inset-4 rounded-2xl overflow-hidden border border-white/10 glass-card">
          <img 
            src={prajwal} 
            alt="Prajwal Profile" 
            className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
          />
          {/* Scanning line animation */}
          <div 
            className="absolute top-0 left-0 w-full h-[20%] bg-gradient-to-b from-transparent via-purple-500/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 animate-[scan_2s_ease-in-out_infinite]" 
            style={{ animation: "scan 2s ease-in-out infinite" }}
          />
        </div>
      </motion.div>
    </div>

    {/* Service Cards */}
    <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
      {services.map((s, i) => (
        <ServiceCard key={s.title} index={i} {...s} />
      ))}
    </div>
  </>
);

export default SectionWrapper(About, "about");
