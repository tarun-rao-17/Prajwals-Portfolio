import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";

const ORBIT_DOTS = [
  { color: "#a855f7", radius: 118, duration: 14, delay: 0 },
  { color: "#ec4899", radius: 132, duration: 18, delay: 2 },
  { color: "#f97316", radius: 105, duration: 11, delay: 4 },
];

const ContactVisual = ({ status = "idle" }) => {
  const containerRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const isSending = status === "sending";
  const isSent = status === "sent";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const orb1X = useTransform(springX, [-0.5, 0.5], [-18, 18]);
  const orb1Y = useTransform(springY, [-0.5, 0.5], [-14, 14]);
  const orb2X = useTransform(springX, [-0.5, 0.5], [22, -22]);
  const orb2Y = useTransform(springY, [-0.5, 0.5], [16, -16]);
  const cardRotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const cardRotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = useCallback(
    (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
    setHovering(false);
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[350px] flex items-center justify-center overflow-hidden rounded-2xl"
      style={{ perspective: 800 }}
    >
      {/* Ambient gradient mesh */}
      <motion.div
        style={{ x: orb1X, y: orb1Y }}
        className="absolute w-56 h-56 rounded-full bg-purple-600/25 blur-[72px] pointer-events-none"
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{ x: orb2X, y: orb2Y }}
        className="absolute w-48 h-48 rounded-full bg-pink-500/20 blur-[64px] pointer-events-none"
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute w-40 h-40 rounded-full bg-orange-500/15 blur-[56px] pointer-events-none"
        animate={{ x: [0, 12, -8, 0], y: [0, -10, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />

      {/* Expanding pulse rings */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute w-44 h-44 rounded-full border border-purple-500/25 pointer-events-none"
          animate={{
            scale: [0.85, 1.55],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            delay: i * 1.15,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Orbiting accent dots */}
      {ORBIT_DOTS.map((dot) => (
        <motion.div
          key={dot.color}
          className="absolute pointer-events-none"
          style={{ width: dot.radius * 2, height: dot.radius * 2 }}
          animate={{ rotate: 360 }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            ease: "linear",
            delay: dot.delay,
          }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full shadow-lg"
            style={{
              backgroundColor: dot.color,
              boxShadow: `0 0 12px ${dot.color}, 0 0 24px ${dot.color}66`,
            }}
          />
        </motion.div>
      ))}

      {/* Floating particles */}
      {[
        { top: "18%", left: "22%", size: 3, delay: 0 },
        { top: "72%", left: "18%", size: 2, delay: 1.2 },
        { top: "28%", left: "78%", size: 2.5, delay: 0.6 },
        { top: "65%", left: "82%", size: 2, delay: 2 },
        { top: "45%", left: "8%", size: 1.5, delay: 1.8 },
        { top: "12%", left: "68%", size: 2, delay: 0.9 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/40 pointer-events-none"
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          animate={{ y: [0, -14, 0], opacity: [0.2, 0.7, 0.2] }}
          transition={{
            duration: 4 + i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}

      {/* Central glass card with envelope */}
      <motion.div
        style={{ rotateX: isSending || isSent ? 0 : cardRotateX, rotateY: isSending || isSent ? 0 : cardRotateY }}
        animate={
          isSent
            ? { y: -120, opacity: 0, scale: 0.85 }
            : isSending
              ? { y: [0, -18, 0], scale: [1, 1.05, 1] }
              : { y: [0, -10, 0] }
        }
        transition={
          isSent
            ? { duration: 1.2, ease: "easeInOut" }
            : isSending
              ? { duration: 0.8, repeat: Infinity, ease: "easeInOut" }
              : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative z-10"
      >
        <motion.div
          animate={{
            boxShadow: hovering
              ? "0 0 60px rgba(168,85,247,0.35), 0 0 100px rgba(236,72,153,0.15)"
              : "0 0 40px rgba(168,85,247,0.2), 0 0 80px rgba(236,72,153,0.08)",
          }}
          transition={{ duration: 0.4 }}
          className="relative w-36 h-36 rounded-3xl glass-card border border-white/15 flex items-center justify-center overflow-hidden"
        >
          {/* Shimmer sweep */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none"
            animate={{ x: ["-120%", "120%"] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
          />

          {/* Envelope icon */}
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="w-16 h-16 relative z-10"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="envGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#f97316" />
              </linearGradient>
            </defs>
            <motion.rect
              x="8"
              y="16"
              width="48"
              height="36"
              rx="6"
              stroke="url(#envGrad)"
              strokeWidth="2.5"
              fill="rgba(168,85,247,0.08)"
              animate={{ strokeOpacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M8 22 L32 38 L56 22"
              stroke="url(#envGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              animate={{ pathLength: [0.85, 1, 0.85] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx="32"
              cy="34"
              r="4"
              fill="url(#envGrad)"
              animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>

        {/* Corner accents */}
        <motion.div
          className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-purple-500/60 blur-[2px]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full bg-pink-500/50 blur-[1px]"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </motion.div>

      {/* Status pill */}
      <motion.div
        key={status}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute bottom-4 flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-white/10 text-xs text-gray-400"
      >
        <motion.span
          className={`w-2 h-2 rounded-full ${
            isSent ? "bg-green-400" : isSending ? "bg-yellow-400" : "bg-green-400"
          }`}
          animate={
            isSending
              ? { scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }
              : { opacity: [1, 0.4, 1] }
          }
          transition={{ duration: isSending ? 0.6 : 2, repeat: Infinity, ease: "easeInOut" }}
        />
        {isSent ? "Message delivered!" : isSending ? "Sending your message..." : "Available for projects"}
      </motion.div>

      {/* Sent trail */}
      <AnimatePresence>
        {isSent && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute z-20 flex flex-col items-center gap-2"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.5 }}
              className="w-16 h-16 rounded-full bg-green-500/15 border border-green-400/40 flex items-center justify-center text-2xl"
            >
              ✓
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-green-400 text-sm font-medium"
            >
              Inbox updated
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactVisual;
