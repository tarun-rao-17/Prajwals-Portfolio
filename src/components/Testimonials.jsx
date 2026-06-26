import { motion } from "framer-motion";
import { testimonials } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import SectionWrapper from "../hoc/SectionWrapper";
import { SectionHeading } from "./About";

// ─── Testimonial Card ──────────────────────────────────────────────────────────
const TestimonialCard = ({ index, testimonial, name, designation, company, image }) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.5, 0.75)}
    className="flex-1 min-w-[280px] max-w-[360px] glass-card rounded-2xl p-6 border border-white/8 hover:border-purple-500/20 transition-all duration-300 group"
  >
    {/* Quote mark */}
    <p className="text-5xl font-serif text-purple-500/40 leading-none mb-3">"</p>
    <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
      {testimonial}
    </p>

    {/* Author */}
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-xl">
        {image}
      </div>
      <div>
        <h4 className="text-white font-semibold text-sm font-[Outfit]">{name}</h4>
        <p className="text-gray-400 text-xs">{designation} · {company}</p>
      </div>
    </div>

    {/* Star rating */}
    <div className="mt-4 flex gap-1">
      {[...Array(5)].map((_, i) => (
        <span key={i} className="text-yellow-400 text-sm">★</span>
      ))}
    </div>
  </motion.div>
);

// ─── Testimonials Section ──────────────────────────────────────────────────────
const Testimonials = () => (
  <>
    <SectionHeading
      overline="What others say"
      title={<>Client <span className="gradient-text">Reviews</span></>}
    />

    <div className="mt-12 flex flex-wrap gap-6 justify-center lg:justify-start">
      {testimonials.map((t, i) => (
        <TestimonialCard key={i} index={i} {...t} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Testimonials, "testimonials");
