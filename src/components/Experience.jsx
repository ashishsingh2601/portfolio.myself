import React, { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import { companyRange, duration, formatRange, progressionLabel } from "../utils/experience";
import { splitEmphasis } from "../utils/emphasis";

const VISIBLE_POINTS = 4;

const Chevron = ({ open }) => (
  <svg
    viewBox='0 0 20 20'
    fill='currentColor'
    aria-hidden='true'
    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`}
  >
    <path d='M7.3 4.3a1 1 0 011.4 0l5 5a1 1 0 010 1.4l-5 5a1 1 0 01-1.4-1.4L11.6 10 7.3 5.7a1 1 0 010-1.4z' />
  </svg>
);

const TechChips = ({ tech }) =>
  tech.length ? (
    <ul className='mt-4 flex flex-wrap gap-2' aria-label='Tech used'>
      {tech.map((t) => (
        <li
          key={t}
          className='rounded-md px-2.5 py-1 text-[12.5px] font-medium text-white-100 bg-white/[0.04] ring-1 ring-white/10 hover:ring-[#915EFF]/60 hover:text-white transition'
        >
          {t}
        </li>
      ))}
    </ul>
  ) : null;

// Bullet text with **metrics** emphasised.
const Emphasised = ({ text }) =>
  splitEmphasis(text).map((seg, i) =>
    seg.strong ? (
      <strong key={i} className='font-semibold text-white'>
        {seg.text}
      </strong>
    ) : (
      seg.text
    )
  );

// Headline numbers for a role, as compact stat tiles.
const ImpactTiles = ({ impact }) =>
  impact?.length ? (
    <dl className='mt-1 mb-4 grid grid-cols-2 lg:grid-cols-4 gap-2.5'>
      {impact.map(({ value, label }) => (
        <div
          key={label}
          className='rounded-xl bg-white/[0.03] ring-1 ring-white/10 px-3 py-2.5 hover:ring-[#915EFF]/50 transition'
        >
          <dt className='sr-only'>{label}</dt>
          <dd className='text-[20px] sm:text-[22px] font-bold leading-tight bg-gradient-to-r from-[#00cea8] to-[#bf61ff] bg-clip-text text-transparent'>
            {value}
          </dd>
          <dd aria-hidden='true' className='mt-0.5 text-[12px] leading-snug text-secondary'>
            {label}
          </dd>
        </div>
      ))}
    </dl>
  ) : null;

const Points = ({ points }) => {
  const [all, setAll] = useState(false);
  const listId = useId();
  // Hiding a single bullet behind a button isn't worth the click.
  const hidden = points.length - VISIBLE_POINTS >= 2 ? points.length - VISIBLE_POINTS : 0;
  const shown = all || hidden <= 0 ? points : points.slice(0, VISIBLE_POINTS);
  return (
    <>
      <ul id={listId} className='list-disc ml-5 space-y-2 marker:text-[#915EFF]'>
        {shown.map((p, i) => (
          <li key={i} className='text-white-100/90 text-[14.5px] leading-relaxed pl-1'>
            <Emphasised text={p} />
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <button
          type='button'
          onClick={() => setAll((v) => !v)}
          aria-expanded={all}
          aria-controls={listId}
          className='mt-2 ml-5 text-[13px] font-semibold text-[#b794ff] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#915EFF] rounded'
        >
          {all ? "Show less" : `Show ${hidden} more`}
        </button>
      )}
    </>
  );
};

const DateMeta = ({ start, end, className = "" }) => {
  const span = duration(start, end);
  return (
    <span className={`inline-flex flex-wrap gap-x-1.5 min-w-0 text-[13px] text-secondary ${className}`}>
      <span className='whitespace-nowrap'>{formatRange(start, end)}</span>
      {span && <span className='whitespace-nowrap text-secondary/70'>· {span}</span>}
    </span>
  );
};

// One role inside a company; collapsible unless it is the only/first open role.
const Role = ({ role, defaultOpen, collapsible }) => {
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const panelId = useId();
  const current = role.end === "present";

  const header = (
    <div className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 w-full'>
      <span className='flex items-center gap-2 text-white text-[16px] sm:text-[17px] font-semibold text-left'>
        {collapsible && <Chevron open={open} />}
        {role.title}
        {current && (
          <span className='inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30'>
            <span className='relative flex h-1.5 w-1.5'>
              {!reduce && <span className='absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping' />}
              <span className='relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400' />
            </span>
            Current
          </span>
        )}
      </span>
      <DateMeta start={role.start} end={role.end} />
    </div>
  );

  const body = (
    <div className='pt-3'>
      <ImpactTiles impact={role.impact} />
      <Points points={role.points} />
      <TechChips tech={role.tech} />
    </div>
  );

  if (!collapsible) {
    return (
      <div>
        {header}
        {body}
      </div>
    );
  }

  return (
    <div>
      <button
        type='button'
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className='w-full rounded-lg -mx-2 px-2 py-1 hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#915EFF] transition-colors'
      >
        {header}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key='panel'
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className='overflow-hidden'
          >
            {body}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CompanyBlock = ({ entry, index, defaultOpen }) => {
  const reduce = useReducedMotion();
  const { start, end } = companyRange(entry.roles);
  const multi = entry.roles.length > 1;
  const progression = progressionLabel(entry.roles);

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.05, ease: "easeOut" }}
      className='relative pl-10 sm:pl-20'
    >
      {/* Rail dot: lights up as it scrolls into view */}
      <motion.span
        aria-hidden='true'
        initial={reduce ? false : { scale: 0.6, backgroundColor: "#151030" }}
        whileInView={{ scale: 1, backgroundColor: "#915EFF" }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.4 }}
        className='absolute left-[15px] sm:left-[23px] top-6 h-3 w-3 rounded-full ring-4 ring-primary'
      />

      <div className='group rounded-2xl bg-tertiary/60 ring-1 ring-white/5 hover:ring-[#915EFF]/30 p-4 sm:p-6 transition'>
        <div className='flex items-center gap-3 sm:gap-4'>
          <div
            className='shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shadow-card ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:shadow-[0_0_24px_-4px_#915EFF]'
            style={{ background: entry.logoBg }}
          >
            <img src={entry.logo} alt='' className='w-[72%] h-[72%] object-contain' />
          </div>

          <div className='min-w-0 flex-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1'>
            <h3 className='text-white text-[19px] sm:text-[22px] font-bold flex items-center gap-2 flex-wrap'>
              {entry.company}
              {progression && (
                <span className='rounded-full px-2 py-0.5 text-[11px] font-semibold text-violet-200 bg-violet-400/10 ring-1 ring-violet-400/30'>
                  {progression}
                </span>
              )}
            </h3>
            {multi && <DateMeta start={start} end={end} />}
          </div>
        </div>

        {/* Roles: full card width on phones, aligned under the company name from sm up */}
        <div className={`mt-4 sm:pl-[72px] ${multi ? "space-y-3" : ""}`}>
          {entry.roles.map((role, i) => (
            <Role
              key={`${role.title}-${role.start}`}
              role={role}
              collapsible={multi}
              defaultOpen={!multi || (defaultOpen && i === 0)}
            />
          ))}
        </div>
      </div>
    </motion.li>
  );
};

const EarlierBlock = ({ entries }) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const reduce = useReducedMotion();
  if (!entries.length) return null;

  const summary = entries
    .map((e) => `${e.roles[0].title}, ${e.company} (${formatRange(e.roles[0].start, e.roles[0].end).slice(-4)})`)
    .join(" · ");

  return (
    <li className='relative pl-10 sm:pl-20'>
      <span aria-hidden='true' className='absolute left-[16px] sm:left-[24px] top-3.5 h-2.5 w-2.5 rounded-full bg-secondary/40 ring-4 ring-primary' />
      <button
        type='button'
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className='flex items-center gap-2 text-left text-secondary hover:text-white text-[14.5px] rounded-lg py-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#915EFF] transition-colors'
      >
        <Chevron open={open} />
        <span>
          <span className='font-semibold'>Earlier:</span> {summary}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            id={panelId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className='overflow-hidden mt-4 space-y-6'
          >
            {entries.map((e, i) => (
              <CompanyBlockInner key={e.company} entry={e} index={i} />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

// Earlier roles reuse the card, without the rail offset.
const CompanyBlockInner = ({ entry }) => (
  <li className='rounded-2xl bg-tertiary/40 ring-1 ring-white/5 p-4 sm:p-6'>
    <div className='flex items-center gap-3 sm:gap-4'>
      <div
        className='shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center ring-1 ring-white/10'
        style={{ background: entry.logoBg }}
      >
        <img src={entry.logo} alt='' className='w-[72%] h-[72%] object-contain' />
      </div>
      <h3 className='text-white text-[18px] font-bold'>{entry.company}</h3>
    </div>
    <div className='mt-3 sm:pl-[60px]'>
      {entry.roles.map((role) => (
        <Role key={role.title} role={role} collapsible={false} defaultOpen />
      ))}
    </div>
  </li>
);

const Experience = () => {
  const listRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const main = experiences.filter((e) => !e.earlier);
  const earlier = experiences.filter((e) => e.earlier);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I have done so far</p>
        <h2 className={styles.sectionHeadText}>Professional Experience.</h2>
      </motion.div>

      <div ref={listRef} className='relative mt-12'>
        {/* Rail: faint track + gradient fill that grows with scroll */}
        <div aria-hidden='true' className='absolute left-[20px] sm:left-[28px] top-2 bottom-2 w-[2px] bg-white/10 rounded-full' />
        <motion.div
          aria-hidden='true'
          style={{ scaleY: reduce ? 1 : progress }}
          className='absolute left-[20px] sm:left-[28px] top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#00cea8] via-[#915EFF] to-[#bf61ff]'
        />

        <ol className='relative space-y-8'>
          {main.map((entry, i) => (
            <CompanyBlock key={entry.company} entry={entry} index={i} defaultOpen={i === 0 || entry.roles.length > 1} />
          ))}
          <EarlierBlock entries={earlier} />
        </ol>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
