import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import { styles } from "../styles";
import { heroImage } from "../assets";
import SocialLinks from "./SocialLinks";

const Hero = () => {
  return (
    <section className='relative w-full md:min-h-[100svh] mx-auto flex items-center'>
      <div
        className={`w-full max-w-7xl mx-auto ${styles.paddingX} pt-28 pb-24 md:py-32 grid md:grid-cols-[1.25fr_1fr] gap-10 md:gap-12 items-center`}
      >
        {/* Left: name, typewriter, socials */}
        <div className='flex flex-row gap-5 text-center md:text-left'>
          <div className='hidden md:flex flex-col items-center mt-5'>
            <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
            <div className='w-1 h-72 violet-gradient' />
          </div>

          <div className='w-full'>
            <h1 className={`${styles.heroHeadText} text-white`}>
              Hey, I'm <span className='text-[#915EFF] whitespace-nowrap'>Ashish Singh</span>
            </h1>

            <p className={`${styles.heroSubText} mt-4 min-h-[2.5em] text-white-100`}>
              <span className="sr-only">
                Software Engineer who loves exploring new tech and building software
              </span>
              <TypeAnimation
                sequence={[
                  "I am a Software Engineer",
                  1500,
                  "I am a Learner",
                  1500,
                  "Who loves exploring new tech",
                  1500,
                  "Who is passionate about building software",
                  1500,
                ]}
                speed={60}
                deletionSpeed={75}
                repeat={Infinity}
                aria-hidden='true'
              />
            </p>

            <SocialLinks className='mt-6 justify-center md:justify-start md:-ml-2' />
          </div>
        </div>

        {/* Right: circular photo frame. On small screens it sits above the name. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className='order-first md:order-none flex justify-center md:justify-end'
        >
          <div className='relative'>
            <div
              aria-hidden='true'
              className='absolute -inset-6 rounded-full bg-[#915EFF]/20 blur-3xl'
            />
            <div className='relative rounded-full p-[3px] green-pink-gradient shadow-card'>
              <div className='rounded-full bg-primary p-1.5'>
                <img
                  src={heroImage}
                  alt='Ashish Singh'
                  className='block w-40 xs:w-48 sm:w-60 md:w-64 lg:w-[22rem] max-w-full aspect-square rounded-full object-cover'
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className='absolute bottom-8 w-full hidden sm:flex justify-center items-center'>
        <a href='#about' aria-label='Scroll to About'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
