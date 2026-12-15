import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { profile } from "../constants";

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>About Me!</h2>
      </motion.div>

      <div className='mt-4 max-w-3xl space-y-4'>
        {profile.about.map((para, i) => (
          <motion.p
            key={i}
            variants={fadeIn("", "", 0.1 + i * 0.1, 1)}
            className={`text-[17px] leading-[30px] ${i === 0 ? "text-white-100" : "text-secondary"}`}
          >
            {para}
          </motion.p>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
