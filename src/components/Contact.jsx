import { motion } from "framer-motion";
import SectionWrapper from "../hoc/SectionWrapper";
import { SectionHeading } from "./About";
import { fadeIn, slideIn } from "../utils/motion";

// ─── WhatsApp number ───────────────────────────────────────────────────────────
const WA_NUMBER = "918310294230"; // country code + number, no +
const WA_MESSAGE = encodeURIComponent(
  "Hi Prajwal! I came across your portfolio and I'd love to discuss a project with you. 🎬"
);
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

// ─── Floating Orb ──────────────────────────────────────────────────────────────
const FloatingOrb = ({ color, size, x, y, delay = 0 }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      width: size, height: size, left: x, top: y,
      filter: "blur(50px)",
    }}
    animate={{ y: [0, -24, 0], opacity: [0.3, 0.65, 0.3] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
  />
);

// ─── WhatsApp Icon SVG ─────────────────────────────────────────────────────────
const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

// ─── Info Pill ─────────────────────────────────────────────────────────────────
const InfoPill = ({ icon, label, value }) => (
  <div
    className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-white/8"
    style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(12px)" }}
  >
    <span className="text-xl">{icon}</span>
    <div>
      <p className="text-gray-500 text-[10px] font-bold tracking-widest uppercase leading-none mb-0.5">{label}</p>
      <p className="text-white text-sm font-semibold">{value}</p>
    </div>
  </div>
);

// ─── Contact Component ─────────────────────────────────────────────────────────
const Contact = () => (
  <div className="flex flex-col xl:flex-row gap-12 items-center overflow-hidden">

    {/* Left: CTA Card */}
    <motion.div
      variants={slideIn("left", "tween", 0.2, 1)}
      className="flex-1 w-full relative rounded-3xl overflow-hidden border border-white/[0.07]"
      style={{
        background: "linear-gradient(135deg, rgba(109,40,217,0.1) 0%, rgba(10,8,30,0.7) 50%, rgba(236,72,153,0.06) 100%)",
        backdropFilter: "blur(24px)",
      }}
    >
      {/* Ambient orbs */}
      <FloatingOrb color="rgba(37,211,102,0.3)" size="320px" x="-80px" y="-80px" delay={0} />
      <FloatingOrb color="rgba(139,92,246,0.2)" size="220px" x="70%" y="50%" delay={2.5} />

      {/* Top shimmer */}
      <motion.div
        className="absolute top-0 left-0 h-px w-full pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(37,211,102,0.7), transparent)" }}
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
      />
      {/* Left accent bar */}
      <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-green-400 via-emerald-500 to-transparent rounded-r-full" />

      <div className="relative p-8 sm:p-12">
        <SectionHeading
          overline="Get in touch"
          title={<>Let's <span className="gradient-text">Connect</span></>}
          subtitle="Have a project in mind or just want to chat? Hit the button below and let's talk directly on WhatsApp — it's the fastest way to reach me."
        />

        {/* WhatsApp CTA Button */}
        <motion.a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          id="whatsapp-cta"
          className="group mt-10 w-full flex items-center justify-center gap-3 py-5 px-8 rounded-2xl font-bold text-white text-lg relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
            boxShadow: "0 0 40px rgba(37,211,102,0.3), 0 8px 32px rgba(37,211,102,0.15)",
          }}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 0 60px rgba(37,211,102,0.45), 0 12px 40px rgba(37,211,102,0.25)",
          }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Shine sweep on hover */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
            style={{
              background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)",
            }}
            initial={{ x: "-100%" }}
            whileHover={{ x: "200%" }}
            transition={{ duration: 0.65 }}
          />
          <WhatsAppIcon className="w-6 h-6 shrink-0 relative z-10" />
          <span className="relative z-10">Get in Touch on WhatsApp</span>
          <motion.span
            className="relative z-10 text-green-200"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          >
            →
          </motion.span>
        </motion.a>

        {/* Hint */}
        <motion.p
          variants={fadeIn("up", "tween", 0.5, 0.8)}
          className="text-center text-gray-500 text-xs mt-4"
        >
          Opens WhatsApp with a pre-filled message · Works on mobile & desktop
        </motion.p>

        {/* Divider */}
        <div className="mt-10 mb-8 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }} />

        {/* Info pills */}
        <motion.div
          variants={fadeIn("up", "tween", 0.55, 0.8)}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <InfoPill icon="📱" label="WhatsApp" value="+91 83102 94230" />
          
          
          <InfoPill icon="🎯" label="Open to" value="Freelance & Collabs" />
        </motion.div>

        {/* Social links */}
        <div className="mt-8 pt-6 border-t border-white/[0.06]">
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-4 font-semibold">Also find me on</p>
          <div className="flex gap-3 flex-wrap">
            {[
              
              { label: "Instagram", href: "https://www.instagram.com/original.sheepproductions?igsh=MXA4cHl6dXR5enFnYw==", icon: "📸" },
              { label: "WhatsApp", href: WA_LINK, icon: "💬" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 text-gray-400 hover:text-purple-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl border border-white/10 group-hover:border-purple-500/40 flex items-center justify-center text-lg transition-all duration-200 group-hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(8px)" }}
                >
                  {s.icon}
                </div>
                <span className="text-xs">{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>

    {/* Right: Visual card */}
    <motion.div
      variants={slideIn("right", "tween", 0.2, 1)}
      className="xl:flex-1 w-full flex flex-col gap-5"
    >
      {/* Large WhatsApp visual */}
      <motion.div
        className="relative rounded-3xl overflow-hidden border border-white/[0.07] p-10 flex flex-col items-center justify-center text-center"
        style={{
          background: "linear-gradient(135deg, rgba(5,8,22,0.6) 0%, rgba(37,211,102,0.06) 100%)",
          backdropFilter: "blur(20px)",
          minHeight: "280px",
        }}
        whileHover={{ scale: 1.01 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <FloatingOrb color="rgba(37,211,102,0.2)" size="200px" x="50%" y="-40px" delay={1} />
        <motion.div
          className="w-24 h-24 rounded-3xl flex items-center justify-center mb-5 relative"
          style={{
            background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
            boxShadow: "0 0 50px rgba(37,211,102,0.4)",
          }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <WhatsAppIcon className="w-12 h-12 text-white" />
        </motion.div>
        <h3 className="text-white font-black text-2xl font-[Outfit] mb-2">Direct to WhatsApp</h3>
        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
          No forms, no waiting. One click opens a personal chat — let's make something great together.
        </p>


      </motion.div>

      {/* Value pills */}
      <div className="flex gap-3 flex-wrap justify-center sm:justify-start">
        {[
          { icon: "⚡", text: "Fast Delivery" },
          { icon: "🎯", text: "Brand Focused" },
          { icon: "🔄", text: "Free Revisions" },
        ].map((item) => (
          <div
            key={item.text}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-sm text-gray-300"
            style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(8px)" }}
          >
            <span className="text-base">{item.icon}</span>
            {item.text}
          </div>
        ))}
      </div>
    </motion.div>
  </div>
);

export default SectionWrapper(Contact, "contact");
