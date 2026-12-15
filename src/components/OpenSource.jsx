import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { openSource } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const STATUS_STYLES = {
  Open: "text-emerald-300 bg-emerald-400/10 ring-emerald-400/30",
  Merged: "text-violet-300 bg-violet-400/10 ring-violet-400/30",
  "Fixed upstream": "text-sky-300 bg-sky-400/10 ring-sky-400/30",
};

const GROUPS = [
  { type: "pr", label: "Pull requests" },
  { type: "issue", label: "Issues & proposed fixes" },
];

const ExternalIcon = () => (
  <svg viewBox='0 0 20 20' fill='currentColor' aria-hidden='true' className='w-4 h-4 shrink-0'>
    <path d='M11 3a1 1 0 100 2h2.59l-6.3 6.3a1 1 0 101.42 1.4L15 6.42V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z' />
    <path d='M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z' />
  </svg>
);

const ContributionCard = ({ index, type, repo, repoUrl, stars, title, number, url, status, date, note, relatedUrl }) => (
  <motion.article
    variants={fadeIn("up", "spring", index * 0.15, 0.75)}
    className='bg-tertiary rounded-2xl p-5 sm:p-6 flex flex-col gap-3 ring-1 ring-white/5 hover:ring-[#915EFF]/40 transition'
  >
    <div className='flex flex-wrap items-center justify-between gap-x-3 gap-y-2'>
      <a
        href={repoUrl}
        target='_blank'
        rel='noreferrer'
        className='text-secondary text-[14px] font-medium hover:text-white'
      >
        {repo}
        <span className='ml-2 text-secondary/70 whitespace-nowrap'>★ {stars}</span>
      </a>
      <span
        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-semibold ring-1 ${STATUS_STYLES[status]}`}
      >
        {status}
      </span>
    </div>

    <h3 className='text-white text-[18px] sm:text-[19px] font-semibold leading-snug break-words'>
      <a href={url} target='_blank' rel='noreferrer' className='hover:underline underline-offset-4'>
        {title}
      </a>
    </h3>

    {note && (
      <p className='text-secondary text-[14px] leading-relaxed'>
        {relatedUrl ? (
          <a href={relatedUrl} target='_blank' rel='noreferrer' className='hover:text-white'>
            {note}
          </a>
        ) : (
          note
        )}
      </p>
    )}

    <div className='mt-auto pt-2 flex items-center justify-between text-[13px] text-secondary/80'>
      <span>
        {type === "pr" ? "PR" : "Issue"} #{number} · {date}
      </span>
      <a
        href={url}
        target='_blank'
        rel='noreferrer'
        aria-label={`Open ${type === "pr" ? "pull request" : "issue"} #${number} on GitHub`}
        className='inline-flex items-center gap-1 p-1 -m-1 hover:text-white'
      >
        GitHub <ExternalIcon />
      </a>
    </div>
  </motion.article>
);

const OpenSource = () => {
  let index = 0;

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Giving back</p>
        <h2 className={styles.sectionHeadText}>Open Source.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        Bugs I've reported and fixes I've contributed to open-source projects.
      </motion.p>

      {GROUPS.map(({ type, label }) => {
        const items = openSource.filter((c) => c.type === type);
        if (!items.length) return null;
        return (
          <div key={type} className='mt-12'>
            <h3 className='text-white text-[20px] font-bold mb-5'>{label}</h3>
            <div className='grid gap-6 md:grid-cols-2'>
              {items.map((c) => (
                <ContributionCard key={c.url} index={index++} {...c} />
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default SectionWrapper(OpenSource, "open-source");
