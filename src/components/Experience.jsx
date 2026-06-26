import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { experiences } from "../constants";
import { textVariant } from "../utils/motion";
import SectionWrapper from "../hoc/SectionWrapper";
import { SectionHeading } from "./About";

// ─── Single timeline card ──────────────────────────────────────────────────────
const ExperienceCard = ({ experience }) => (
  <VerticalTimelineElement
    contentStyle={{
      background: "rgba(255,255,255,0.03)",
      color: "#fff",
      border: "1px solid rgba(168,85,247,0.2)",
      boxShadow: "0 4px 30px rgba(168,85,247,0.1)",
      borderRadius: "16px",
    }}
    contentArrowStyle={{ borderRight: "7px solid rgba(168,85,247,0.2)" }}
    date={experience.date}
    dateClassName="text-gray-400 text-sm font-medium"
    iconStyle={{
      background: experience.iconBg,
      border: "2px solid rgba(168,85,247,0.4)",
      fontSize: "24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
    icon={<span>{experience.icon}</span>}
  >
    <div>
      <h3 className="text-white font-bold text-xl font-[Outfit]">
        {experience.title}
      </h3>
      <p className="text-purple-300 text-sm font-semibold mt-1" style={{ margin: 0 }}>
        {experience.company_name}
      </p>
    </div>
    <ul className="mt-5 list-none ml-1 space-y-2">
      {experience.points.map((point, i) => (
        <li key={i} className="text-gray-300 text-sm leading-relaxed flex gap-2">
          <span className="text-purple-400 mt-0.5 flex-shrink-0">▸</span>
          {point}
        </li>
      ))}
    </ul>
  </VerticalTimelineElement>
);

// ─── Experience Section ────────────────────────────────────────────────────────
const Experience = () => (
  <>
    <SectionHeading
      overline="What I have done so far"
      title={<>Work <span className="gradient-text">Experience</span></>}
    />

    <div className="mt-20 flex flex-col">
      <VerticalTimeline lineColor="rgba(168,85,247,0.3)">
        {experiences.map((exp, i) => (
          <ExperienceCard key={i} experience={exp} />
        ))}
      </VerticalTimeline>
    </div>
  </>
);

export default SectionWrapper(Experience, "experience");
