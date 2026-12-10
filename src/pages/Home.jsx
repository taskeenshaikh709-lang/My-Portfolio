import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  BarChart3,
  TrendingUp,
  Mail,
  ExternalLink,
  Clock,
  Award,
  Code2,
  Database,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import PageTransition from '../components/PageTransition';
import heroPortraitImg from '../assets/hero-portrait.png';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

const coreTools = [
  { name: 'Python', category: 'Data & Backend' },
  { name: 'Pandas', category: 'Data Analysis' },
  { name: 'NumPy', category: 'Numerical Computing' },
  { name: 'Matplotlib', category: 'Visualization' },
  { name: 'Seaborn', category: 'Statistical Plots' },
  { name: 'SQL', category: 'Databases' },
  { name: 'HTML', category: 'Web Markup' },
  { name: 'CSS', category: 'Styling' },
  { name: 'JavaScript', category: 'Interactivity' },
  { name: 'React', category: 'Frontend UI' },
];

const featuredProjectIds = ['bloodlink', 'tripwise', 'insighthub', 'weatherwise'];

export default function Home() {
  const featuredProjects = featuredProjectIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <PageTransition className="bg-[#F8F7F3] text-[#111111] min-h-screen overflow-x-hidden">
      {/* 1. TWO-COLUMN DATA SCIENCE HERO */}
      <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-24 editorial-grain overflow-hidden">
        {/* Subtle Lavender Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-0 lg:right-[10%] w-[300px] sm:w-[460px] h-[300px] sm:h-[460px] rounded-full blur-[110px] opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(196,181,253,0.45) 0%, rgba(147,165,253,0.2) 50%, rgba(248,247,243,0) 75%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT COLUMN: Identity, Intro, CTAs, Socials, Exploring Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#111111]/10 text-[11px] font-mono uppercase tracking-[0.16em] text-[#444444]">
                <span className="w-2 h-2 rounded-full bg-[#A78BFA]" />
                <span>B.Tech CSE Student | Data Science</span>
              </div>

              <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[4rem] leading-[1.08] tracking-tight text-[#111111]">
                Hello, I&apos;m{' '}
                <span className="italic block sm:inline">Taskeen Shaikh.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed max-w-xl">
                I&apos;m a 2nd-year Computer Science Engineering student specializing
                in Data Science, passionate about exploratory data analysis,
                programming in Python, and building clean, purposeful web and
                technology solutions.
              </p>

              {/* Action Buttons + Social Icons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#111111] text-[#F8F7F3] text-xs sm:text-sm font-medium tracking-wide shadow-[0_10px_28px_rgba(17,17,17,0.14)] hover:bg-[#262626] transition-all hover:-translate-y-0.5"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-white/90 border border-[#111111]/15 text-[#111111] text-xs sm:text-sm font-medium tracking-wide hover:bg-white hover:border-[#111111]/35 transition-all hover:-translate-y-0.5"
                >
                  <span>Contact Me</span>
                </Link>

                <div className="flex items-center gap-2">
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="p-3 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/90 border border-[#111111]/12 text-[#111111] hover:bg-[#111111] hover:text-white transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-3 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/90 border border-[#111111]/12 text-[#111111] hover:bg-[#111111] hover:text-white transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Currently Exploring Card + Python/Tech Reference */}
              <div className="pt-2 max-w-md">
                <div className="p-4 rounded-2xl bg-white/85 border border-[#111111]/10 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#F3F1FA] text-[#111111] shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#777777]">
                      Currently Exploring
                    </p>
                    <p className="text-sm font-medium text-[#111111] mt-0.5">
                      Data Science &amp; Machine Learning
                    </p>
                    <p className="text-xs text-[#666666] mt-1 font-mono">
                      Python · Pandas · EDA · Scikit-learn
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Prominent Portrait Frame + Subtle Data Elements */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative"
            >
              {/* Elegant Portrait Frame */}
              <div className="relative mx-auto max-w-[340px] sm:max-w-[380px] lg:max-w-none bg-white/85 border border-[#111111]/12 p-4 sm:p-5 shadow-[0_24px_60px_rgba(17,17,17,0.08)]">
                {/* Subtle technical frame header */}
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#777777] pb-3 border-b border-[#111111]/8">
                  <span>Taskeen Shaikh</span>
                  <span className="text-[#6D28D9]">Data Science</span>
                </div>

                {/* Portrait Image Area */}
                <div className="relative mt-3 aspect-[4/5] w-full bg-[#EFECE4] overflow-hidden flex items-end justify-center">
                  {/* Subtle analytical dot grid inside frame */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-35"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(17,17,17,0.16) 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                  />
                  {/* Soft lavender radial glow behind portrait */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-8 w-52 h-52 rounded-full bg-[#C4B5FD]/30 blur-2xl"
                  />
                  <img
                    src={heroPortraitImg}
                    alt="Portrait of Taskeen Shaikh"
                    loading="eager"
                    className="relative z-10 w-full h-full object-contain object-bottom contrast-[1.03]"
                  />
                </div>

                {/* Frame footer */}
                <div className="mt-3 pt-3 border-t border-[#111111]/8 flex items-center justify-between text-[11px] font-mono text-[#666666]">
                  <span>Navi Mumbai, India</span>
                  <span>9.86 SGPA</span>
                </div>
              </div>

              {/* Decorative Data Chart Mini-Card 1 (Top-Left on sm+, stacked on xs) */}
              <div className="hidden sm:block sm:absolute -top-4 -left-4 lg:-left-8 z-20 w-48 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-[#111111]/10 shadow-[0_12px_30px_rgba(17,17,17,0.08)]">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#666666]">
                  <span>EDA Trend</span>
                  <TrendingUp className="w-3.5 h-3.5 text-[#7C3AED]" />
                </div>
                <svg viewBox="0 0 140 36" className="w-full h-8 mt-2">
                  <path
                    d="M 4 28 L 28 22 L 50 25 L 74 13 L 98 16 L 120 7 L 136 9"
                    fill="none"
                    stroke="#111111"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="120" cy="7" r="3" fill="#A78BFA" />
                </svg>
                <p className="text-[10px] font-mono text-[#777777] mt-1">
                  Python · Pandas · NumPy
                </p>
              </div>

              {/* Decorative Data Chart Mini-Card 2 (Bottom-Right on sm+) */}
              <div className="hidden sm:block sm:absolute -bottom-5 -right-3 lg:-right-6 z-20 w-48 p-3.5 rounded-xl bg-[#080808] text-white border border-white/12 shadow-[0_14px_34px_rgba(17,17,17,0.18)]">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-white/65">
                  <span>Analytics</span>
                  <BarChart3 className="w-3.5 h-3.5 text-[#C4B5FD]" />
                </div>
                <div className="flex items-end gap-1.5 h-8 mt-2">
                  {[40, 68, 52, 88, 64, 95, 76].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`flex-1 rounded-t-sm ${
                        i === 5 ? 'bg-[#C4B5FD]' : 'bg-white/25'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[10px] font-mono text-white/60 mt-1.5">
                  Matplotlib · Seaborn · SQL
                </p>
              </div>

              {/* Mobile Data Visual Summary Row (visible only on < sm) */}
              <div className="grid grid-cols-2 gap-3 mt-4 sm:hidden">
                <div className="p-3 rounded-xl bg-white/90 border border-[#111111]/10">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[#666666]">
                    <span>EDA</span>
                    <TrendingUp className="w-3 h-3 text-[#7C3AED]" />
                  </div>
                  <p className="text-xs font-medium mt-1">Python &amp; Pandas</p>
                </div>
                <div className="p-3 rounded-xl bg-[#080808] text-white border border-white/10">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-white/60">
                    <span>Viz</span>
                    <BarChart3 className="w-3 h-3 text-[#C4B5FD]" />
                  </div>
                  <p className="text-xs font-medium mt-1">Matplotlib &amp; SQL</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT ME SECTION */}
      <section className="py-16 sm:py-20 border-t border-[#111111]/10 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                01 · About Me
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl mt-2 leading-tight">
                Turning curiosity into{' '}
                <span className="italic">data-driven software.</span>
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="text-sm sm:text-base text-[#444444] leading-relaxed">
                I&apos;m pursuing a B.Tech in Computer Science Engineering (Data
                Science), currently in my 2nd year with a strong academic record
                (9.50 SGPA in Semester 1 and 9.86 SGPA in Semester 2). I enjoy
                exploring structured datasets, uncovering patterns through
                visualization, and building full-stack web applications that solve
                practical problems.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#111111] border-b border-[#111111]/30 pb-1 hover:border-[#111111] transition-colors"
                >
                  <span>Read Full Biography</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT I WORK WITH SECTION */}
      <section className="py-16 sm:py-20 border-t border-[#111111]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                02 · What I Work With
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl mt-2">
                Data Science &amp; <span className="italic">Web Stack</span>
              </h2>
            </div>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#111111] border-b border-[#111111]/30 pb-1 self-start sm:self-auto hover:border-[#111111]"
            >
              <span>Explore Full Toolkit</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {coreTools.map((tool) => (
              <div
                key={tool.name}
                className="p-4 sm:p-5 bg-white/85 border border-[#111111]/10 hover:border-[#111111]/30 transition-colors"
              >
                <div className="flex items-center justify-between text-[#777777]">
                  <span className="font-mono text-[10px] uppercase tracking-wider">
                    {tool.category}
                  </span>
                  {tool.category.includes('Data') ||
                  tool.category.includes('Visualization') ||
                  tool.category.includes('Numerical') ||
                  tool.category.includes('Statistical') ? (
                    <Database className="w-3.5 h-3.5 text-[#7C3AED]" />
                  ) : (
                    <Code2 className="w-3.5 h-3.5 text-[#111111]/50" />
                  )}
                </div>
                <p className="font-serif text-xl sm:text-2xl mt-2 text-[#111111]">
                  {tool.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS SECTION */}
      <section className="py-16 sm:py-24 bg-[#080808] text-white dark-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
                03 · Featured Projects
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl mt-2">
                Selected <span className="italic">Work</span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/80 hover:text-white border-b border-white/25 pb-1 self-start sm:self-auto"
            >
              <span>View All 7 Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {featuredProjects.map((proj, index) => {
              const displayTitle =
                proj.id === 'insighthub'
                  ? 'Titanic Dataset Analysis (InsightHub)'
                  : proj.title;

              return (
                <motion.article
                  key={proj.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="group border border-white/12 bg-white/[0.03] p-5 sm:p-7 flex flex-col justify-between hover:border-white/30 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-white/50">
                      <span className="text-[#C4B5FD]">{proj.number}</span>
                      <span>{proj.category}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl mt-3 group-hover:text-[#C4B5FD] transition-colors">
                      <Link to={`/projects/${proj.id}`}>{displayTitle}</Link>
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-white/50 mt-1">
                      {proj.subtitle}
                    </p>
                    <p className="text-sm text-white/75 mt-3.5 leading-relaxed">
                      {proj.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {proj.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-[11px] font-mono border border-white/12 bg-white/[0.03] text-white/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full bg-white text-[#080808] text-xs font-medium hover:bg-[#C4B5FD] transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>

                    {proj.liveUrl ? (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full bg-[#FACC15] text-[#080808] text-xs font-medium hover:bg-[#FDE047] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full border border-white/15 text-white/55 text-xs font-mono">
                        <Clock className="w-3 h-3" />
                        <span>Demo Coming Soon</span>
                      </span>
                    )}

                    <Link
                      to={`/projects/${proj.id}`}
                      className="inline-flex items-center gap-1 ml-auto text-xs font-mono uppercase tracking-wider text-[#C4B5FD] hover:text-white py-1"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ACHIEVEMENTS HIGHLIGHT SECTION */}
      <section className="py-16 sm:py-20 border-b border-[#111111]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                04 · Achievements &amp; Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl mt-2">
                Academic &amp; <span className="italic">Hackathon Highlights</span>
              </h2>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#111111] border-b border-[#111111]/30 pb-1 self-start sm:self-auto hover:border-[#111111]"
            >
              <span>View All Milestones</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div className="p-6 bg-white/85 border border-[#111111]/10">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#777777]">
                Academic Excellence
              </p>
              <p className="font-serif text-4xl mt-3 text-[#111111]">9.86</p>
              <p className="text-sm font-medium mt-1">Second Semester SGPA</p>
              <p className="text-xs text-[#666666] mt-1">9.50 SGPA in Sem 1</p>
            </div>

            <div className="p-6 bg-white/85 border border-[#111111]/10">
              <div className="flex items-center justify-between text-[#777777]">
                <span className="font-mono text-[10px] uppercase tracking-widest">
                  Competitions
                </span>
                <Award className="w-4 h-4 text-[#7C3AED]" />
              </div>
              <p className="font-serif text-2xl mt-3 text-[#111111]">
                Poster &amp; PPT Winner
              </p>
              <p className="text-xs text-[#666666] mt-2 leading-relaxed">
                First place in technical Poster and PPT competitions.
              </p>
            </div>

            <div className="p-6 bg-white/85 border border-[#111111]/10">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#777777]">
                Hackathons
              </p>
              <p className="font-serif text-2xl mt-3 text-[#111111]">
                Algorithm X &amp; Enigma 5.0
              </p>
              <p className="text-xs text-[#666666] mt-2 leading-relaxed">
                National-Level Hackathon participant.
              </p>
            </div>

            <div className="p-6 bg-white/85 border border-[#111111]/10">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#777777]">
                Experience
              </p>
              <p className="font-serif text-2xl mt-3 text-[#111111]">
                SkillMe &amp; DataNexus
              </p>
              <p className="text-xs text-[#666666] mt-2 leading-relaxed">
                Data Science Intern at SkillMe · Technical Team Member at AIKTC
                DataNexus Club.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT ME SECTION */}
      <section className="py-16 sm:py-24 bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="border border-[#111111]/12 bg-white p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                05 · Contact Me
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl mt-3 leading-tight">
                Have an idea?{' '}
                <span className="italic">Let&apos;s build something meaningful.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#555555] mt-3">
                Reach out for data science internships, collaborative projects, or
                technical discussions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] rounded-full bg-[#111111] text-[#F8F7F3] text-xs sm:text-sm font-medium hover:bg-[#262626] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{profile.email}</span>
              </a>

              <div className="flex items-center justify-center gap-2.5">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-[#111111]/15 text-xs font-medium hover:border-[#111111]/40 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-[#111111]/15 text-xs font-medium hover:border-[#111111]/40 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[#F3F1FA] text-[#111111] text-xs font-medium hover:bg-[#E5E0F7] transition-colors"
                >
                  <span>Contact Form</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
