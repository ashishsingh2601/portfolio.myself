import React, { useEffect, useState } from "react";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { ashishResume, menu, close } from "../assets";
import SocialLinks from "./SocialLinks";

const ResumeButton = ({ className = "", onClick }) => (
  <a
    href={ashishResume}
    download='Ashish_Singh_Resume.pdf'
    target='_blank'
    rel='noreferrer'
    onClick={onClick}
    className={`inline-flex items-center justify-center rounded-lg border border-[#915EFF] px-4 py-2 text-[15px] font-medium text-white hover:bg-[#915EFF] transition-colors ${className}`}
  >
    Resume
  </a>
);

const Navbar = () => {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (title) => {
    setActive(title);
    setOpen(false);
  };

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-4 fixed top-0 z-20 transition-colors ${
        scrolled || open ? "bg-primary/90 backdrop-blur border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <a
          href='#'
          className='flex items-center gap-2'
          onClick={(e) => {
            e.preventDefault();
            go("");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span className='text-white text-[18px] font-bold'>
            Ashish Singh
          </span>
        </a>

        <div className='hidden sm:flex items-center gap-8'>
          <ul className='list-none flex flex-row gap-8'>
            {navLinks.map((nav) => (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  onClick={() => go(nav.title)}
                  className={`${
                    active === nav.title ? "text-white" : "text-secondary"
                  } hover:text-white text-[16px] font-medium transition-colors`}
                >
                  {nav.title}
                </a>
              </li>
            ))}
          </ul>
          <ResumeButton />
        </div>

        <div className='sm:hidden flex items-center'>
          <button
            type='button'
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls='mobile-menu'
            onClick={() => setOpen((v) => !v)}
            className='p-2 -mr-2'
          >
            <img src={open ? close : menu} alt='' className='w-[28px] h-[28px] object-contain' />
          </button>

          <div
            id='mobile-menu'
            className={`${
              open ? "flex" : "hidden"
            } p-6 black-gradient absolute top-[68px] right-0 mx-4 my-2 min-w-[220px] z-10 rounded-xl flex-col gap-5 shadow-card`}
          >
            <ul className='list-none flex flex-col gap-4'>
              {navLinks.map((nav) => (
                <li key={nav.id}>
                  <a
                    href={`#${nav.id}`}
                    onClick={() => go(nav.title)}
                    className={`block py-1 font-medium text-[17px] ${
                      active === nav.title ? "text-white" : "text-secondary"
                    }`}
                  >
                    {nav.title}
                  </a>
                </li>
              ))}
            </ul>
            <ResumeButton className='w-full' onClick={() => setOpen(false)} />
            <SocialLinks className='-ml-2 flex-wrap' iconClassName='w-5 h-5' />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
