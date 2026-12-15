import React, { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion, useReducedMotion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { fetchTotalDownloads, downloadsLabel } from "../utils/npmDownloads";

const ArrowIcon = () => (
  <svg viewBox='0 0 20 20' fill='currentColor' aria-hidden='true' className='w-4 h-4'>
    <path d='M11 3a1 1 0 100 2h2.59l-6.3 6.3a1 1 0 101.42 1.4L15 6.42V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z' />
    <path d='M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z' />
  </svg>
);

const NpmIcon = () => (
  <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' className='w-4 h-4'>
    <path d='M1.76 0h20.48C23.21 0 24 .79 24 1.76v20.48c0 .97-.79 1.76-1.76 1.76H1.76C.79 24 0 23.21 0 22.24V1.76C0 .79.79 0 1.76 0zm3.6 4.8v14.4h7.2V8.4h3.6v10.8h3.6V4.8H5.36z' />
  </svg>
);

// Shows the fallback right away, then swaps in npm's live total if it arrives
// within 6s. Any failure keeps the fallback.
const useLiveStat = (fallback, npmDownloads) => {
  const [stat, setStat] = useState(fallback);
  useEffect(() => {
    if (!npmDownloads) return undefined;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    fetchTotalDownloads(npmDownloads.package, npmDownloads.since, { signal: controller.signal })
      .then((total) => setStat(downloadsLabel(total)))
      .catch(() => {})
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [npmDownloads]);
  return stat;
};

const ProjectCard = ({ index, name, kind, description, image, liveUrl, codeUrl, npmUrl, stat: fallbackStat, npmDownloads, highlights, tech }) => {
  const reduce = useReducedMotion();
  const stat = useLiveStat(fallbackStat, npmDownloads);

  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.2, 0.75)} className='h-full'>
      <Tilt
        tiltMaxAngleX={6}
        tiltMaxAngleY={6}
        transitionSpeed={450}
        tiltEnable={!reduce}
        className='group h-full bg-tertiary p-5 rounded-2xl flex flex-col ring-1 ring-white/5 hover:ring-[#915EFF]/40 transition'
      >
        {/* Landing page preview; click opens the live site */}
        <a
          href={liveUrl}
          target='_blank'
          rel='noreferrer'
          aria-label={`Open ${name} live`}
          className='relative block w-full aspect-[3/2] overflow-hidden rounded-xl ring-1 ring-white/10 group-hover:ring-white/25 bg-black-200 transition'
        >
          <img
            src={image}
            alt={`${name} landing page`}
            loading='lazy'
            className='w-full h-full object-cover'
          />
          {/* Solid backgrounds keep the pills readable over light screenshots */}
          <span className='absolute top-3 left-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white-100 ring-1 ring-white/10 shadow-md'>
            {kind}
          </span>
          {stat && (
            <span className='absolute top-3 right-3 rounded-full bg-[#022c22] px-2.5 py-1 text-[11px] font-semibold text-[#a7f3d0] ring-1 ring-[#34d399]/40 shadow-md'>
              {stat}
            </span>
          )}
        </a>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[22px]'>{name}</h3>
          <p className='mt-2 text-secondary text-[14.5px] leading-relaxed'>{description}</p>
        </div>

        <ul className='mt-4 flex flex-wrap gap-2' aria-label='Highlights'>
          {highlights.map((h) => (
            <li
              key={h}
              className='rounded-full px-2.5 py-1 text-[12px] font-medium text-violet-200 bg-violet-400/10 ring-1 ring-violet-400/25'
            >
              {h}
            </li>
          ))}
        </ul>

        <p className='mt-4 text-[13px] leading-relaxed text-secondary'>
          <span className='font-semibold text-white-100'>Tech Stack:</span> {tech.join(" · ")}
        </p>

        <div className='mt-auto pt-5 flex flex-wrap gap-2'>
          <a
            href={liveUrl}
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center gap-1.5 rounded-lg bg-[#915EFF] hover:bg-[#7c47f0] px-4 py-2 text-[14px] font-semibold text-white transition-colors'
          >
            Live <ArrowIcon />
          </a>
          <a
            href={codeUrl}
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center gap-1.5 rounded-lg ring-1 ring-white/15 hover:ring-white/40 px-4 py-2 text-[14px] font-semibold text-white-100 transition'
          >
            <img src={github} alt='' className='w-4 h-4 object-contain' /> Code
          </a>
          {npmUrl && (
            <a
              href={npmUrl}
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-1.5 rounded-lg ring-1 ring-white/15 hover:ring-white/40 px-4 py-2 text-[14px] font-semibold text-white-100 transition'
            >
              <NpmIcon /> npm
            </a>
          )}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>My work</p>
      <h2 className={styles.sectionHeadText}>Projects.</h2>
    </motion.div>

    <motion.p
      variants={fadeIn("", "", 0.1, 1)}
      className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
    >
      Things I've designed, built and shipped. Every one is live.
    </motion.p>

    <div className='mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3'>
      {projects.map((project, index) => (
        <ProjectCard key={project.name} index={index} {...project} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Works, "projects");
