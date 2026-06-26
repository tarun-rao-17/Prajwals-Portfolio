import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { textVariant, fadeIn, staggerContainer } from "../utils/motion";
import HeroCanvas from "./canvas/HeroOrb";

// ─── Typewriter Effect ─────────────────────────────────────────────────────────
const useTypewriter = (words, speed = 100, pause = 2000) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.substring(0, text.length + 1));
          if (text === current) {
            setTimeout(() => setIsDeleting(true), pause);
          }
        } else {
          setText(current.substring(0, text.length - 1));
          if (text === "") {
            setIsDeleting(false);
            setWordIndex((i) => (i + 1) % words.length);
          }
        }
      },
      isDeleting ? speed / 2 : speed
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, speed, pause]);

  return text;
};

// ─── Scroll Down Indicator ─────────────────────────────────────────────────────
const ScrollDown = () => (
  <div className="absolute bottom-10 w-full flex justify-center items-center">
    <a href="#about">
      <div className="w-[35px] h-[64px] rounded-3xl border-4 border-purple-400/50 flex justify-center items-start p-2">
        <motion.div
          animate={{ y: [0, 24, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
          className="w-3 h-3 rounded-full bg-purple-400"
        />
      </div>
    </a>
  </div>
);

// ─── Stat Card ─────────────────────────────────────────────────────────────────
const StatCard = ({ number, label }) => (
  <div className="flex flex-col items-center sm:items-start">
    <span className="text-3xl sm:text-4xl font-black gradient-text font-[Outfit]">{number}</span>
    <span className="text-gray-400 text-sm mt-1">{label}</span>
  </div>
);

// ─── Hero Section ─────────────────────────────────────────────────────────────
const Hero = () => {
  const role = useTypewriter(
    ["Video Editor 🎬", "Content Writer ✍️", "Brand Storyteller 🎯", "Creative Director 🌟"],
    90,
    2200
  );

  return (
    <section className="relative w-full min-h-screen flex flex-col">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#050816] to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-16 flex flex-col-reverse lg:flex-row items-center justify-between w-full flex-1 pt-28 pb-32 gap-12">
        {/* Left Content */}
        <motion.div
          variants={staggerContainer(0.1, 0.2)}
          initial="hidden"
          animate="show"
          className="flex flex-col z-10 max-w-xl"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeIn("down", "tween", 0.1, 0.6)} className="flex items-center gap-3 mb-6">
            <div className="flex gap-1">
              {[0,1,2].map(i => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
            <span className="text-purple-400 text-sm font-semibold tracking-widest uppercase">
              Available for Work
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={textVariant(0.2)}
            className="text-5xl sm:text-7xl font-black text-white leading-none font-[Outfit] mb-4"
          >
            Hi, I'm{" "}
            <span className="gradient-text">Prajwal N</span>
          </motion.h1>

          {/* Typewriter Role */}
          <motion.div variants={fadeIn("up", "tween", 0.3, 0.8)} className="h-16 flex items-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-300 font-[Space_Grotesk]">
              {role}
              <span className="animate-pulse text-purple-400 ml-0.5">|</span>
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeIn("up", "tween", 0.4, 0.8)}
            className="text-gray-400 text-base sm:text-lg leading-relaxed mb-10"
          >
            I craft compelling stories through{" "}
            <span className="text-purple-300 font-medium">video editing</span> and{" "}
            <span className="text-pink-300 font-medium">written content</span> — turning ideas
            into experiences that captivate audiences and grow brands.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeIn("up", "tween", 0.5, 0.8)} className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/25"
            >
              View My Work
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3.5 rounded-full font-semibold text-white border border-white/20 glass-card hover:border-purple-400/50 transition-all duration-300 hover:scale-105"
            >
              Let's Connect
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeIn("up", "tween", 0.6, 0.8)}
            className="flex flex-wrap gap-10 pt-8 border-t border-white/10"
          >
            <StatCard number="10+" label="Videos Edited" />
            <StatCard number="20+" label="Scripts Written" />
            <StatCard number="2+"   label="Brands Directed" />
          </motion.div>
        </motion.div>

        {/* Right 3D Orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="w-full lg:w-[480px] h-[400px] lg:h-[540px] relative flex-shrink-0"
        >
          <HeroCanvas />
        </motion.div>
      </div>

      <ScrollDown />
    </section>
  );
};

export default Hero;
