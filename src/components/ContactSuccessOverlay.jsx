import { useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  angle: (i / 24) * 360,
  distance: 80 + (i % 5) * 18,
  size: 4 + (i % 3) * 2,
  color: ["#a855f7", "#ec4899", "#f97316", "#22c55e", "#c084fc"][i % 5],
  delay: (i % 6) * 0.02,
}));

const ContactSuccessOverlay = ({ show, onClose }) => {
  const particles = useMemo(() => CONFETTI, []);

  useEffect(() => {
    if (!show) return undefined;
    const timer = setTimeout(onClose, 4500);
    return () => clearTimeout(timer);
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#050816]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative z-10 w-full max-w-sm text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Confetti burst */}
            <div className="absolute left-1/2 top-16 -translate-x-1/2 pointer-events-none">
              {particles.map((p) => (
                <motion.span
                  key={p.id}
                  className="absolute rounded-full"
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                    boxShadow: `0 0 8px ${p.color}`,
                  }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                  animate={{
                    x: Math.cos((p.angle * Math.PI) / 180) * p.distance,
                    y: Math.sin((p.angle * Math.PI) / 180) * p.distance,
                    opacity: [1, 1, 0],
                    scale: [0, 1.2, 0.6],
                  }}
                  transition={{
                    duration: 1.1,
                    delay: 0.15 + p.delay,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>

            {/* Success ring + checkmark */}
            <div className="relative mx-auto mb-6 w-28 h-28">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-green-400/30"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.6, 1.15, 1], opacity: [0, 1, 1] }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-green-500/10"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.1 }}
              />
              <motion.div
                className="absolute inset-2 rounded-full bg-gradient-to-br from-green-400/20 to-emerald-500/10 border border-green-400/40 flex items-center justify-center"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 20, delay: 0.15 }}
              >
                <motion.svg
                  viewBox="0 0 52 52"
                  className="w-12 h-12"
                  initial="hidden"
                  animate="visible"
                >
                  <motion.circle
                    cx="26"
                    cy="26"
                    r="22"
                    fill="none"
                    stroke="#4ade80"
                    strokeWidth="2.5"
                    variants={{
                      hidden: { pathLength: 0, opacity: 0 },
                      visible: {
                        pathLength: 1,
                        opacity: 1,
                        transition: { duration: 0.5, ease: "easeOut" },
                      },
                    }}
                  />
                  <motion.path
                    fill="none"
                    stroke="#4ade80"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 27l8 8 16-16"
                    variants={{
                      hidden: { pathLength: 0, opacity: 0 },
                      visible: {
                        pathLength: 1,
                        opacity: 1,
                        transition: { duration: 0.4, delay: 0.35, ease: "easeOut" },
                      },
                    }}
                  />
                </motion.svg>
              </motion.div>

              {/* Pulse rings */}
              {[0, 1].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border border-green-400/40"
                  initial={{ scale: 0.8, opacity: 0.6 }}
                  animate={{ scale: 1.6, opacity: 0 }}
                  transition={{
                    duration: 1.8,
                    delay: 0.3 + i * 0.4,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>

            <motion.h3
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-2xl font-bold text-white mb-2"
            >
              Message Sent!
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="text-gray-400 text-sm leading-relaxed"
            >
              Your message is on its way to my inbox.
              <br />
              I&apos;ll get back to you within 24 hours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 text-xs text-purple-300"
            >
              <motion.span
                animate={{ x: [0, 6, 0], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                ✉️
              </motion.span>
              Delivered successfully
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactSuccessOverlay;
