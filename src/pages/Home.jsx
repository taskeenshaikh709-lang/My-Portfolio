import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Code2,
  GraduationCap,
  MapPin,
  ArrowDown,
  ArrowUpRight,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import PageTransition from '../components/PageTransition';
import portraitImg from '../assets/portrait.png';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

const cardIcons = {
  exploring: Sparkles,
  building: Code2,
  education: GraduationCap,
  location: MapPin,
};

function RotatingStamp() {
  return (
    <div className="relative w-24 h-24 sm:w-28 sm:h-28 select-none pointer-events-none">
      <svg viewBox="0 0 120 120" className="w-full h-full animate-slow-spin">
        <defs>
          <path
            id="stampCircle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#555555"
          fontSize="8.5"
          fontWeight="500"
          letterSpacing="2.4"
          className="font-mono uppercase"
        >
          <textPath href="#stampCircle">
            TASKEEN SHAIKH · DATA SCIENCE · PORTFOLIO ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[#111111] text-base">✦</span>
      </div>
    </div>
  );
}

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <PageTransition className="bg-[#F8F7F3] text-[#111111] min-h-screen">
      {/* HERO SECTION — Reference 1 Editorial Composition */}
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden editorial-grain">
        {/* Subtle Lavender / Periwinkle Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[28%] left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full blur-[110px] opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(196,181,253,0.45) 0%, rgba(147,165,253,0.28) 45%, rgba(248,247,243,0) 75%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          {/* Top Editorial Metadata Row */}
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-[#777777] mb-8 sm:mb-10">
            <span>VOL. 02 // 2026</span>
            <span className="hidden sm:inline">{profile.coordinates}</span>
            <span>B.TECH CSE · DATA SCIENCE</span>
          </div>

          {/* Rotating Circular Text Stamp (Desktop Right) */}
          <div className="hidden md:block absolute right-8 top-24 z-20">
            <RotatingStamp />
          </div>

          {/* Centered Editorial Headline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-serif text-[2.75rem] sm:text-6xl lg:text-[4.75rem] leading-[1.04] tracking-tight text-[#111111]">
              <span className="block font-normal">{profile.hero.headlineLine1}</span>
              <span className="block italic font-normal mt-1">
                {profile.hero.headlineLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-[#555555] leading-relaxed">
              {profile.hero.intro}
            </p>

            {/* Hero CTA Buttons + Social Icons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#111111] text-[#F8F7F3] text-xs sm:text-sm font-medium tracking-wide shadow-[0_10px_28px_rgba(17,17,17,0.16)] hover:bg-[#262626] transition-all hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-full bg-white/85 border border-[#111111]/12 text-[#111111] hover:bg-[#111111] hover:text-white transition-all hover:-translate-y-0.5 shadow-sm"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-full bg-white/85 border border-[#111111]/12 text-[#111111] hover:bg-[#111111] hover:text-white transition-all hover:-translate-y-0.5 shadow-sm"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Central Portrait + Floating Information Cards */}
          <div className="relative mt-10 sm:mt-14 max-w-5xl mx-auto">
            {/* Subtle SVG Connector Lines (Desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 520"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-10"
            >
              <path
                d="M 210 130 Q 330 160 400 220"
                fill="none"
                stroke="rgba(17,17,17,0.14)"
                strokeWidth="1"
              />
              <path
                d="M 790 120 Q 670 155 600 220"
                fill="none"
                stroke="rgba(17,17,17,0.14)"
                strokeWidth="1"
              />
              <path
                d="M 225 360 Q 340 340 410 300"
                fill="none"
                stroke="rgba(17,17,17,0.14)"
                strokeWidth="1"
              />
              <path
                d="M 775 370 Q 665 345 595 300"
                fill="none"
                stroke="rgba(17,17,17,0.14)"
                strokeWidth="1"
              />
            </svg>

            {/* Portrait Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-[280px] sm:w-[350px] lg:w-[400px] h-[380px] sm:h-[470px] lg:h-[520px] flex items-end justify-center z-10"
            >
              {/* Soft halo behind head */}
              <div
                aria-hidden="true"
                className="absolute bottom-12 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#C4B5FD]/35 via-[#93A5FD]/25 to-white/40 blur-2xl"
              />
              <img
                src={portraitImg}
                alt="Portrait of Taskeen Shaikh"
                className="relative z-10 w-full h-full object-contain object-bottom grayscale contrast-[1.08] brightness-[1.02] drop-shadow-[0_20px_40px_rgba(17,17,17,0.12)]"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 100%)',
                }}
              />
            </motion.div>

            {/* Floating Cards — Desktop Absolute Positioning */}
            <div className="hidden lg:block">
              {profile.floatingCards.map((card, idx) => {
                const Icon = cardIcons[card.id] || Sparkles;
                const posMap = {
                  'left-top': 'top-10 left-4',
                  'right-top': 'top-6 right-4',
                  'left-bottom': 'bottom-16 left-8',
                  'right-bottom': 'bottom-12 right-8',
                };
                const floatOffsets = [
                  [0, -7, 0],
                  [0, 7, 0],
                  [0, -6, 0],
                  [0, 6, 0],
                ];

                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{
                      opacity: 1,
                      y: floatOffsets[idx],
                    }}
                    transition={{
                      opacity: { duration: 0.6, delay: 0.25 + idx * 0.1 },
                      y: {
                        duration: 4.5 + idx * 0.6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    className={`absolute ${posMap[card.position]} z-20 w-64 p-4 rounded-2xl bg-white/82 backdrop-blur-md border border-white shadow-[0_14px_40px_rgba(17,17,17,0.07)]`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-[#F3F1FA] text-[#111111] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-wider text-[#777777]">
                          {card.label}
                        </p>
                        <p className="text-sm font-medium text-[#111111] mt-0.5 leading-snug">
                          {card.value}
                        </p>
                        <p className="text-[11px] text-[#777777] mt-1">{card.meta}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Responsive Cards Grid — Mobile & Tablet */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6 lg:hidden">
              {profile.floatingCards.map((card) => {
                const Icon = cardIcons[card.id] || Sparkles;
                return (
                  <div
                    key={card.id}
                    className="p-4 rounded-2xl bg-white/85 backdrop-blur-md border border-[#111111]/8 shadow-[0_8px_24px_rgba(17,17,17,0.05)]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-[#F3F1FA] text-[#111111] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-wider text-[#777777]">
                          {card.label}
                        </p>
                        <p className="text-sm font-medium text-[#111111] mt-0.5">
                          {card.value}
                        </p>
                        <p className="text-xs text-[#777777] mt-0.5">{card.meta}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Editorial Captions & Scroll Indicator */}
          <div className="mt-12 pt-6 border-t border-[#111111]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#777777]">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#111111]/30" />
              <span className="font-mono uppercase tracking-widest">
                Navi Mumbai · India
              </span>
            </div>

            <a
              href="#selected-work"
              className="inline-flex items-center gap-2 font-mono uppercase tracking-widest text-[11px] text-[#111111] hover:text-[#555555] transition-colors"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </a>

            <div className="flex items-center gap-2">
              <span>✦</span>
              <span>Less noise. More clarity.</span>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL SELECTED WORK PREVIEW */}
      <section
        id="selected-work"
        className="py-20 sm:py-24 bg-[#080808] text-white dark-grain"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
                Selected Index
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl mt-2">
                Featured <span className="italic">Projects</span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/80 hover:text-white border-b border-white/25 pb-1 self-start sm:self-auto"
            >
              <span>View Fragmented Gallery</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((proj, index) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group border border-white/12 bg-white/[0.03] p-6 flex flex-col justify-between hover:border-white/30 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-white/50">
                    <span>{proj.number}</span>
                    <span>{proj.category}</span>
                  </div>
                  <h3 className="font-serif text-2xl mt-4 group-hover:text-[#C4B5FD] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-white/60 mt-1">{proj.subtitle}</p>
                  <p className="text-sm text-white/75 mt-4 leading-relaxed">
                    {proj.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-white/50">
                    {proj.technologies.slice(0, 3).join(' · ')}
                  </span>
                  <Link
                    to={`/projects/${proj.id}`}
                    className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#C4B5FD] hover:text-white"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
