import React from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { skills } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { styles } from "../styles";

const SkillChip = ({ name, icon, muted }) => (
  <li
    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[14px] font-medium ring-1 ${
      muted
        ? "text-secondary ring-white/10 bg-transparent"
        : "text-white-100 ring-white/10 bg-white/[0.04] hover:ring-[#915EFF]/50 transition"
    }`}
  >
    {icon && <img src={icon} alt='' className='w-4 h-4 object-contain' />}
    {name}
  </li>
);

const SkillGroup = ({ index, category, items, muted }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.1, 0.6)}
    className={`rounded-2xl p-5 sm:p-6 ring-1 ${
      muted ? "ring-white/5 bg-transparent" : "ring-white/5 bg-tertiary"
    }`}
  >
    <h3 className={`text-[17px] font-semibold mb-4 ${muted ? "text-secondary" : "text-white"}`}>
      {category}
    </h3>
    <ul className='flex flex-wrap gap-2'>
      {items.map((item) => (
        <SkillChip key={item.name} {...item} muted={muted} />
      ))}
    </ul>
  </motion.div>
);

const Tech = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>What I work with</p>
      <h2 className={styles.sectionHeadText}>Technical Skills.</h2>
    </motion.div>

    <div className='mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
      {skills.map((group, index) => (
        <SkillGroup key={group.category} index={index} {...group} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Tech, "skills");
