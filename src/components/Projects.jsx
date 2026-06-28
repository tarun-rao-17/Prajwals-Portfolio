import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { zoomIn } from "../utils/motion";
import SectionWrapper from "../hoc/SectionWrapper";
import { SectionHeading } from "./About";



// ─── Animation Variants ────────────────────────────────────────────────────────
const slideInLeft = {
  hidden: { x: -80, opacity: 0, filter: "blur(8px)" },
  show: {
    x: 0, opacity: 1, filter: "blur(0px)",
    transition: { type: "spring", stiffness: 60, damping: 18, duration: 0.9 },
  },
};

const slideInRight = {
  hidden: { x: 80, opacity: 0, filter: "blur(8px)" },
  show: {
    x: 0, opacity: 1, filter: "blur(0px)",
    transition: { type: "spring", stiffness: 60, damping: 18, duration: 0.9 },
  },
};

const slideUp = (delay = 0) => ({
  hidden: { y: 40, opacity: 0, filter: "blur(4px)" },
  show: {
    y: 0, opacity: 1, filter: "blur(0px)",
    transition: { type: "spring", stiffness: 70, damping: 16, delay },
  },
});

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const snapVariant = {
  hidden: { scale: 0.85, opacity: 0, y: 20 },
  show: {
    scale: 1, opacity: 1, y: 0,
    transition: { type: "spring", stiffness: 80, damping: 14 },
  },
};

// ─── Floating Orb ──────────────────────────────────────────────────────────────
const FloatingOrb = ({ color, size, x, y, delay = 0 }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      width: size, height: size, left: x, top: y,
      filter: "blur(40px)",
    }}
    animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
  />
);



// ─── PDF Modal ─────────────────────────────────────────────────────────────────
import { useEffect as _useEffect } from "react";

const PDFModal = ({ onClose, src, title }) => {
  // Lock page scroll while modal is open
  _useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  const modalContent = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Blurred backdrop */}
      <motion.div
        className="absolute inset-0"
        initial={{ backdropFilter: "blur(0px)", backgroundColor: "rgba(0,0,0,0)" }}
        animate={{ backdropFilter: "blur(20px)", backgroundColor: "rgba(0,0,0,0.82)" }}
        transition={{ duration: 0.35 }}
      />

      {/* Modal */}
      <motion.div
        variants={zoomIn(0, 0.35)}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-4xl h-[88vh] rounded-3xl overflow-hidden border border-emerald-500/20 shadow-2xl shadow-emerald-900/30 flex flex-col"
        style={{ background: "rgba(10,8,30,0.9)", backdropFilter: "blur(24px)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Orb in modal */}
        <FloatingOrb color="rgba(16,185,129,0.35)" size="200px" x="60%" y="-60px" />

        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b border-white/8 shrink-0"
          style={{ background: "rgba(255,255,255,0.03)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600/40 to-teal-600/40 border border-emerald-500/30 flex items-center justify-center text-base">📄</div>
            <div>
              <h3 className="text-white font-bold text-sm font-[Outfit]">{title}</h3>
              <p className="text-gray-500 text-xs">Full document · Scroll inside to read</p>
            </div>
          </div>
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.1, backgroundColor: "rgba(239,68,68,0.25)" }}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors duration-200 text-xs font-bold"
          >
            ✕
          </motion.button>
        </div>

        {/* iFrame — scroll is isolated here, page won't scroll */}
        <div
          className="relative flex-1 bg-gray-950"
          style={{ overscrollBehavior: "contain", overflow: "hidden" }}
        >
          <iframe
            src={src}
            title={title}
            className="absolute inset-0 w-full h-full"
            style={{
              border: "none",
              overscrollBehavior: "contain",
            }}
            allow="autoplay"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        </div>
      </motion.div>
    </motion.div>
  );

  return typeof document !== "undefined" ? createPortal(modalContent, document.body) : null;
};

// ─── Category Number Badge ─────────────────────────────────────────────────────
const CategoryBadge = ({ number, color }) => (
  <span
    className="text-xs font-black tracking-widest font-mono px-2 py-0.5 rounded-full border"
    style={{ color, borderColor: `${color}55`, background: `${color}15` }}
  >
    {number}
  </span>
);

// ─── Direction Section ─────────────────────────────────────────────────────────
const DirectionSection = () => (
  <motion.div
    variants={slideInLeft}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.15 }}
    className="relative rounded-3xl overflow-hidden border border-white/[0.07] group"
    style={{
      background: "linear-gradient(135deg, rgba(109,40,217,0.08) 0%, rgba(10,8,30,0.6) 50%, rgba(5,8,22,0.55) 100%)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
    }}
  >
    <FloatingOrb color="rgba(139,92,246,0.35)" size="280px" x="-80px" y="-80px" delay={0} />
    <FloatingOrb color="rgba(79,70,229,0.2)" size="180px" x="70%" y="40%" delay={2} />
    <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-purple-500 via-violet-400 to-transparent rounded-r-full" />
    <motion.div
      className="absolute top-0 left-0 h-px w-full"
      style={{ background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.6), transparent)" }}
      animate={{ x: ["-100%", "100%"] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
    />
    <div className="relative p-8 sm:p-10">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-7">
        <motion.div variants={slideUp(0.05)} className="flex items-center gap-5">
          <motion.div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 border border-purple-500/20 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.25), rgba(79,70,229,0.15))" }}
            whileHover={{ rotate: [0, -5, 5, 0], scale: 1.08 }}
            transition={{ duration: 0.5 }}
          >
            🎬
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-transparent" />
          </motion.div>
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <CategoryBadge number="01" color="#a78bfa" />
              <span className="text-purple-400/70 text-xs tracking-widest uppercase font-semibold">Category</span>
            </div>
            <h3 className="text-white font-black text-2xl sm:text-3xl font-[Outfit] leading-none">Direction</h3>
          </div>
        </motion.div>
      </div>

      <motion.p
        variants={slideUp(0.15)}
        className="text-gray-300/90 text-base leading-relaxed max-w-3xl mb-7"
      >
        Directed the short film "Into the Character," taking ownership of the screenplay, creative direction, and on-set execution from concept to completion. Oversaw multiple production departments, including storytelling, lighting, and visual planning, to ensure a cohesive final output. Demonstrated the ability to manage end-to-end filmmaking while delivering an engaging and well-executed project.
      </motion.p>

      <motion.div
        variants={slideUp(0.2)}
        className="h-px mb-6"
        style={{ background: "linear-gradient(90deg, rgba(139,92,246,0.5), rgba(79,70,229,0.2), transparent)" }}
      />

      <motion.div variants={slideUp(0.22)}>
        <p className="text-purple-400/50 text-xs font-bold tracking-widest uppercase mb-4">Featured Work</p>
        <motion.div
          className="relative w-full rounded-2xl overflow-hidden border border-purple-500/20 shadow-xl shadow-purple-900/30 group/player"
          whileHover={{ scale: 1.01, boxShadow: "0 0 40px rgba(139,92,246,0.25)" }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          style={{ background: "rgba(0,0,0,0.6)" }}
        >
          <div className="absolute inset-0 rounded-2xl border border-purple-400/0 group-hover/player:border-purple-400/30 transition-all duration-500 pointer-events-none z-10" />
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              src="https://www.youtube.com/embed/Gp4DnmU0Rl8"
              title="Direction Showcase"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full rounded-2xl"
              style={{ border: "none" }}
            />
          </div>
        </motion.div>
        
      </motion.div>

      <motion.div
        variants={slideUp(0.38)}
        className="relative mt-8 rounded-2xl overflow-hidden border border-amber-500/15 p-6"
        style={{
          background: "linear-gradient(135deg, rgba(245,158,11,0.06) 0%, rgba(10,8,30,0.5) 100%)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-amber-500/50 via-orange-400/30 to-transparent" />
        <FloatingOrb color="rgba(245,158,11,0.2)" size="150px" x="80%" y="-40px" delay={1.5} />
        <div className="relative flex flex-col sm:flex-row sm:items-start justify-between gap-5">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl border border-amber-500/25 shrink-0"
                style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(249,115,22,0.1))" }}
              >
                🎯
              </div>
              <div>
                <p className="text-amber-400/60 text-[10px] font-bold tracking-widest uppercase leading-none mb-1">Sub-category</p>
                <h4 className="text-white font-bold text-lg font-[Outfit] leading-none">
                  Brand Storytelling &amp; Directing Ads
                </h4>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
              Directed a brand ad for <span className="text-amber-300 font-semibold">Nudge</span> — a focus &amp; behaviour app built to help people build better habits and stay intentional. The reel captures the tension between distraction and deep work, using visual metaphors and tight pacing to communicate the app&apos;s core promise: <span className="text-amber-300 font-semibold">reclaim your attention</span>.
            </p>
          </div>
          <div className="flex flex-row sm:flex-col gap-3 self-start sm:self-center flex-wrap">
            <motion.a
              href="https://www.instagram.com/reel/DZFvTcouaH4/?igsh=cGlxM2I2MDN6dWhx"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.06, boxShadow: "0 0 20px rgba(245,158,11,0.25)" }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-xs text-amber-300 whitespace-nowrap border border-amber-500/30 hover:border-amber-400/50 hover:text-amber-200 transition-colors duration-300 shrink-0"
              style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(249,115,22,0.08))", backdropFilter: "blur(8px)" }}
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
              View Ad 1
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
            </motion.a>
            <motion.a
              href="https://www.instagram.com/reel/DaHo9v_uxJk/?igsh=am1iYml6ZHNsNjVw"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.06, boxShadow: "0 0 20px rgba(245,158,11,0.25)" }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-xs text-amber-300 whitespace-nowrap border border-amber-500/30 hover:border-amber-400/50 hover:text-amber-200 transition-colors duration-300 shrink-0"
              style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(249,115,22,0.08))", backdropFilter: "blur(8px)" }}
            >
              <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
              View Ad 2
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
            </motion.a>
          </div>
        </div>
      </motion.div>
    </div>
  </motion.div>
);

// ─── Video Editing Section ─────────────────────────────────────────────────────
const VIDEO_EDITING_PROJECTS = [
  {
    id: 1,
    title: "Edit Showcase — Vol. 1",
    
    tag: "Cinematic Edit",
    icon: "🎞️",
    src: "https://drive.google.com/file/d/1Djb-p9pjDwV7Tj7HC_Hi9bscomHJVxg_/preview",
    
  },
  {
    id: 2,
    title: "Edit Showcase — Vol. 2",
    
    tag: "Dynamic Cut",
    icon: "⚡",
    src: "https://drive.google.com/file/d/1ET2cVxVcm-Mt5GZ9BsUX6A_IQ6ltmMn0/preview",
  },
];

const VideoEditingSection = () => (
  <motion.div
    variants={slideInRight}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.1 }}
    className="relative rounded-3xl overflow-hidden border border-white/[0.07] group"
    style={{
      background: "linear-gradient(135deg, rgba(5,8,22,0.55) 0%, rgba(10,8,30,0.6) 50%, rgba(14,116,144,0.08) 100%)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
    }}
  >
    {/* Ambient orbs */}
    <FloatingOrb color="rgba(6,182,212,0.28)" size="280px" x="75%" y="-70px" delay={1} />
    <FloatingOrb color="rgba(99,102,241,0.18)" size="200px" x="5%" y="55%" delay={2.8} />

    {/* Right accent bar */}
    <div className="absolute right-0 top-0 w-1 h-full bg-gradient-to-b from-cyan-400 via-sky-400 to-transparent rounded-l-full" />

    {/* Top shimmer line */}
    <motion.div
      className="absolute top-0 left-0 h-px w-full"
      style={{ background: "linear-gradient(90deg, transparent, rgba(34,211,238,0.6), transparent)" }}
      animate={{ x: ["-100%", "100%"] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "linear", repeatDelay: 2.5 }}
    />

    <div className="relative p-8 sm:p-10">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-7">
        <motion.div variants={slideUp(0.05)} className="flex items-center gap-5">
          <motion.div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 border border-cyan-500/20 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, rgba(6,182,212,0.22), rgba(99,102,241,0.12))" }}
            whileHover={{ rotate: [0, -5, 5, 0], scale: 1.08 }}
            transition={{ duration: 0.5 }}
          >
            🎬
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-transparent" />
          </motion.div>
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <CategoryBadge number="02" color="#22d3ee" />
              <span className="text-cyan-400/70 text-xs tracking-widest uppercase font-semibold">Category</span>
            </div>
            <h3 className="text-white font-black text-2xl sm:text-3xl font-[Outfit] leading-none">Video Editing</h3>
          </div>
        </motion.div>
      </div>

      {/* Description */}
      <motion.p
        variants={slideUp(0.15)}
        className="text-gray-300/90 text-base leading-relaxed max-w-3xl mb-7"
      >
        Raw footage is just the beginning. I transform clips into polished, story-driven pieces — sculpting pacing, layering sound design, dialing in colour grades, and syncing every cut to the emotion of the moment. The result? Edits that{" "}
        <span className="text-cyan-300 font-semibold">don't just look good — they hit different</span>.
      </motion.p>

      {/* Divider */}
      <motion.div
        variants={slideUp(0.2)}
        className="h-px mb-6"
        style={{ background: "linear-gradient(90deg, rgba(6,182,212,0.5), rgba(99,102,241,0.2), transparent)" }}
      />

      <motion.p variants={slideUp(0.22)} className="text-cyan-400/50 text-xs font-bold tracking-widest uppercase mb-5">
        Featured Edits
      </motion.p>

      {/* Video Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="flex flex-col gap-8"
      >
        {VIDEO_EDITING_PROJECTS.map((video) => (
          <motion.div
            key={video.id}
            variants={snapVariant}
            className="group/vid"
          >
            {/* Video label row */}
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-lg border border-cyan-500/20 shrink-0"
                style={{ background: "linear-gradient(135deg, rgba(6,182,212,0.18), rgba(99,102,241,0.1))" }}
              >
                {video.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-white font-bold text-sm font-[Outfit]">{video.title}</span>
                  <span
                    className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(6,182,212,0.12)", color: "#67e8f9", border: "1px solid rgba(6,182,212,0.25)" }}
                  >
                    {video.tag}
                  </span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed mt-0.5">{video.description}</p>
              </div>
            </div>

            {/* Embedded Video Player */}
            <motion.div
              className="relative w-full rounded-2xl overflow-hidden border border-cyan-500/20 shadow-xl shadow-cyan-900/20 group-hover/vid:shadow-cyan-500/15 transition-shadow duration-500"
              whileHover={{ scale: 1.005, boxShadow: "0 0 40px rgba(6,182,212,0.18)" }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              style={{ background: "rgba(0,0,0,0.7)" }}
            >
              {/* Hover border glow */}
              <div className="absolute inset-0 rounded-2xl border border-cyan-400/0 group-hover/vid:border-cyan-400/25 transition-all duration-500 pointer-events-none z-10" />
              {/* 16:9 wrapper */}
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  src={video.src}
                  title={video.title}
                  allow="autoplay"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full rounded-2xl"
                  style={{ border: "none" }}
                />
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Info banner */}
      <motion.div
        variants={slideUp(0.5)}
        className="mt-8 flex items-center gap-3 p-4 rounded-2xl border border-cyan-500/15"
        style={{ background: "rgba(6,182,212,0.05)" }}
      >
        <div className="w-7 h-7 rounded-full bg-cyan-500/15 flex items-center justify-center text-sm shrink-0">🎯</div>
        <p className="text-gray-400 text-sm">
          Both videos stream directly in the browser —{" "}
          <span className="text-cyan-400 font-semibold">no downloads or external apps needed</span>. Use the player controls to play, pause, or go full-screen.
        </p>
      </motion.div>
    </div>
  </motion.div>
);

// ─── Writing Section ───────────────────────────────────────────────────────────
const WRITING_SAMPLES = [
  {
    id: 1,
    title: "Writing Sample 1",
    
    icon: "📝",
    tag: "Brand Copy 1",
    src: "https://drive.google.com/file/d/1sFwU3SWxPMJEXyj-jdogPfGO4Gj4KdgB/preview",
  },
  {
    id: 2,
    title: "Writing Sample 2",
    
    icon: "📝",
    tag: "Brand Copy 2",
    src: "https://drive.google.com/file/d/1mqYi5CCzWKA36b5UDSJQCl-CIqHSDHGp/preview",
  },
  {
    id: 3,
    title: "Writing Sample 3",
    
    icon: "📝",
    tag: "Brand Copy 3",
    src: "https://drive.google.com/file/d/1doENuWd0fgCCFmJg_bGiSYwzxG_v_r6Y/preview",
  },
];

const WritingSection = () => {
  const [activePDF, setActivePDF] = useState(null);

  return (
    <>
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative rounded-3xl overflow-hidden border border-white/[0.07] group"
        style={{
          background: "linear-gradient(135deg, rgba(5,46,22,0.12) 0%, rgba(10,8,30,0.6) 50%, rgba(5,8,22,0.55) 100%)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        {/* Ambient orbs */}
        <FloatingOrb color="rgba(16,185,129,0.28)" size="240px" x="-60px" y="-40px" delay={0.5} />
        <FloatingOrb color="rgba(20,184,166,0.18)" size="180px" x="65%" y="55%" delay={3} />

        {/* Left accent bar */}
        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-emerald-400 via-teal-400 to-transparent rounded-r-full" />

        {/* Top shimmer */}
        <motion.div
          className="absolute top-0 left-0 h-px w-full"
          style={{ background: "linear-gradient(90deg, transparent, rgba(52,211,153,0.6), transparent)" }}
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
        />

        <div className="relative p-8 sm:p-10">
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-7">
            <motion.div variants={slideUp(0.05)} className="flex items-center gap-5">
              <motion.div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 border border-emerald-500/20 relative overflow-hidden"
                style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.22), rgba(20,184,166,0.12))" }}
                whileHover={{ rotate: [0, -5, 5, 0], scale: 1.08 }}
                transition={{ duration: 0.5 }}
              >
                ✍️
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-transparent" />
              </motion.div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <CategoryBadge number="03" color="#34d399" />
                  <span className="text-emerald-400/70 text-xs tracking-widest uppercase font-semibold">Category</span>
                </div>
                <h3 className="text-white font-black text-2xl sm:text-3xl font-[Outfit] leading-none">Writing</h3>
              </div>
            </motion.div>
          </div>

          {/* Description */}
          <motion.p
            variants={slideUp(0.15)}
            className="text-gray-300/90 text-base leading-relaxed max-w-3xl mb-7"
          >
            Versatile ad scriptwriter specializing in crafting humorous, feel-good, and emotionally resonant copy that connects brands deeply with their audiences.
          </motion.p>

          {/* Divider */}
          <motion.div
            variants={slideUp(0.2)}
            className="h-px mb-6"
            style={{ background: "linear-gradient(90deg, rgba(16,185,129,0.5), rgba(20,184,166,0.2), transparent)" }}
          />

          {/* PDF Cards */}
          <motion.p variants={slideUp(0.22)} className="text-emerald-400/50 text-xs font-bold tracking-widest uppercase mb-4">
            Writing Samples
          </motion.p>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col gap-3 mb-6"
          >
            {WRITING_SAMPLES.map((sample) => (
              <motion.button
                key={sample.id}
                variants={snapVariant}
                onClick={() => setActivePDF(sample)}
                whileHover={{ scale: 1.015, x: 4, boxShadow: "0 0 24px rgba(16,185,129,0.12)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full text-left flex items-center gap-4 p-4 rounded-2xl border border-emerald-500/10 hover:border-emerald-500/30 transition-all duration-300 group/card cursor-pointer"
                style={{ background: "rgba(16,185,129,0.04)", backdropFilter: "blur(8px)" }}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 border border-emerald-500/15 group-hover/card:border-emerald-500/40 transition-colors duration-300"
                  style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(20,184,166,0.08))" }}
                >
                  {sample.icon}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-white font-semibold text-sm">{sample.title}</span>
                    <span
                      className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(16,185,129,0.12)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.2)" }}
                    >
                      {sample.tag}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed truncate">{sample.description}</p>
                </div>

                {/* Arrow */}
                <div className="flex items-center gap-1.5 text-emerald-400/40 group-hover/card:text-emerald-400 transition-colors duration-300 shrink-0">
                  <span className="text-xs font-semibold hidden sm:block">Preview</span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-sm"
                  >
                    →
                  </motion.span>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Hint banner */}
          <motion.div
            variants={slideUp(0.4)}
            className="flex items-center gap-3 p-4 rounded-2xl border border-emerald-500/15"
            style={{ background: "rgba(16,185,129,0.05)" }}
          >
            <div className="w-7 h-7 rounded-full bg-emerald-500/15 flex items-center justify-center text-sm shrink-0">💡</div>
            <p className="text-gray-400 text-sm">
              Click any sample to preview it in-browser —{" "}
              <span className="text-emerald-400 font-semibold">no downloads, no sign-in needed</span>.
            </p>
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence>
        {activePDF && (
          <PDFModal
            src={activePDF.src}
            title={activePDF.title}
            onClose={() => setActivePDF(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

// ─── Projects Section ──────────────────────────────────────────────────────────
const Projects = () => (
  <>
    <SectionHeading
      overline="My Work"
      title={<>Featured <span className="gradient-text">Projects</span></>}
      subtitle="Three creative verticals — one unified vision. Explore my work across direction, reels, and writing."
    />

    <div className="mt-12 flex flex-col gap-8">
      <DirectionSection />
      <VideoEditingSection />
      <WritingSection />
    </div>
  </>
);

export default SectionWrapper(Projects, "projects");
