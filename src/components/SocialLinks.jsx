import React from "react";
import { socialLinks } from "../constants";

// Row of social profile icons. Each link is a 40px+ tap target.
const SocialLinks = ({ className = "", iconClassName = "w-6 h-6" }) => (
  <ul className={`flex items-center gap-1 ${className}`}>
    {socialLinks.map(({ name, url, icon }) => (
      <li key={name}>
        <a
          href={url}
          target='_blank'
          rel='noreferrer'
          aria-label={name}
          title={name}
          className='flex items-center justify-center p-2 rounded-lg opacity-80 hover:opacity-100 hover:bg-white/5 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#915EFF] transition'
        >
          <img src={icon} alt='' className={`${iconClassName} object-contain`} />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
