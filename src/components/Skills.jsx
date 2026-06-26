import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import SectionWrapper from "../hoc/SectionWrapper";
import { SectionHeading } from "./About";

// ─── Skills data (no external images needed) ────────────────────────────────
const skillGroups = [
  {
    category: "Video Editing",
    color: "from-purple-600 to-violet-600",
    skills: [
      { name: "Adobe Premiere Pro", level: 95, icon: "🎬" },
      { name: "After Effects",      level: 70, icon: "✨" },
      { name: "Cap Cut",    level: 85, icon: "✂️" },
      
    ],
  },
  {
    category: "Content & Writing",
    color: "from-pink-600 to-rose-600",
    skills: [
      
      { name: "Script Writing",     level: 90, icon: "🖊️" },
     {name:"Screen Writing ",level:95,icon:"🎞️"},
      { name: "Short Form/Reels",        level: 85, icon: "💡" },
    ],
  },
  {
    category: "Design & Tools",
    color: "from-orange-500 to-yellow-500",
    skills: [
      { name: "Adobe Photoshop",    level: 80, icon: "🖼️" },
      { name: "Canva",              level: 90, icon: "🎭" },
      { name: "CapCut",             level: 88, icon: "📱" },
      
    ],
  },
];

// ─── Skill Bar ────────────────────────────────────────────────────────────────
const SkillBar = ({ name, level, icon, color, index }) => (
  <motion.div
    variants={fadeIn("right", "tween", 0.1 * index, 0.5)}
    className="mb-4"
  >
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <span className="text-lg">{icon}</span>
        <span className="text-gray-300 text-sm font-medium">{name}</span>
      </div>
      <span className="text-gray-400 text-sm font-semibold">{level}%</span>
    </div>
    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 1.2, delay: 0.1 * index, ease: "easeOut" }}
        viewport={{ once: true }}
        className={`h-full bg-gradient-to-r ${color} rounded-full relative`}
      >
        {/* Shimmer */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
      </motion.div>
    </div>
  </motion.div>
);

// ─── Skills Group Card ─────────────────────────────────────────────────────────
const SkillGroupCard = ({ category, color, skills, groupIndex }) => (
  <motion.div
    variants={fadeIn("up", "spring", groupIndex * 0.2, 0.75)}
    className="flex-1 min-w-[280px] glass-card rounded-2xl p-6 border border-white/8 hover:border-purple-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
  >
    {/* Category header */}
    <div className="flex items-center gap-3 mb-6">
      <div className={`w-1.5 h-8 rounded-full bg-gradient-to-b ${color}`} />
      <h3 className="text-white font-bold text-lg font-[Outfit]">{category}</h3>
    </div>
    {skills.map((skill, i) => (
      <SkillBar key={skill.name} {...skill} color={color} index={i} />
    ))}
  </motion.div>
);

// ─── Skills Section ────────────────────────────────────────────────────────────
const Skills = () => (
  <>
    <SectionHeading
      overline="What I bring to the table"
      title={<>My <span className="gradient-text">Skills</span></>}
      subtitle="A diverse toolkit spanning video production, written content, and design — everything needed to produce polished, high-impact creative work."
    />

    <div className="mt-12 flex flex-wrap gap-6">
      {skillGroups.map((group, i) => (
        <SkillGroupCard key={group.category} {...group} groupIndex={i} />
      ))}
    </div>

    {/* Floating tool badges */}
    <motion.div
      variants={fadeIn("up", "tween", 0.6, 0.8)}
      className="mt-12 flex flex-wrap gap-3 justify-center"
    >
      {["Premiere Pro","After Effects","DaVinci Resolve","Final Cut","CapCut","Canva","Audition","Photoshop","WordPress","Notion","Trello"].map((tool) => (
        <span
          key={tool}
          className="px-4 py-2 rounded-full text-xs font-semibold text-gray-300 glass-card border border-white/10 hover:border-purple-500/40 hover:text-purple-300 transition-all duration-200 cursor-default"
        >
          {tool}
        </span>
      ))}
    </motion.div>
  </>
);

export default SectionWrapper(Skills, "skills");
