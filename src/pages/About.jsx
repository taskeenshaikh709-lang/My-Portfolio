import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Code2, Cpu, Users } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import portraitImg from '../assets/portrait.png';
import { profile } from '../data/profile';

const journeyPillars = [
  {
    icon: Cpu,
    title: 'Data Science & Analytics',
    body: 'Exploring how raw datasets transform into clear visual stories and predictive insights through Python, Pandas, and exploratory data analysis.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Craft',
    body: 'Building clean, responsive interfaces with React and Tailwind CSS backed by structured Flask APIs and relational databases.',
  },
  {
    icon: Users,
    title: 'Hackathons & Collaboration',
    body: 'Actively participating in national-level hackathons like Algorithm X and Enigma 5.0 to learn fast, collaborate under pressure, and ship prototypes.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    body: 'Balancing strong academic rigor in Computer Science Engineering with hands-on experimentation in machine learning and UI/UX.',
  },
];

export default function About() {
  return (
    <PageTransition className="bg-[#F8F7F3] text-[#111111] min-h-screen pt-28 sm:pt-36 pb-20 editorial-grain">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Header */}
        <div className="border-b border-[#111111]/12 pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#777777]">
            01 // Editorial Biography
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl mt-4 leading-[1.05]">
            Driven by curiosity,{' '}
            <span className="italic">grounded in code & data.</span>
          </h1>
        </div>

        {/* Split Editorial Intro + Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mt-12 items-start">
          <div className="lg:col-span-5">
            <div className="relative bg-white/70 border border-[#111111]/10 p-6 sm:p-8 shadow-[0_20px_50px_rgba(17,17,17,0.05)]">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#777777] mb-4">
                <span>PORTRAIT // 2026</span>
                <span>NAVI MUMBAI</span>
              </div>
              <div className="aspect-[4/5] w-full bg-[#EFECE4] overflow-hidden flex items-end justify-center">
                <img
                  src={portraitImg}
                  alt="Taskeen Shaikh"
                  className="w-full h-full object-contain object-bottom grayscale contrast-105"
                />
              </div>
              <div className="mt-4 pt-4 border-t border-[#111111]/10 flex items-center justify-between text-xs text-[#555555]">
                <span>Taskeen Shaikh</span>
                <span className="font-mono">CSE (Data Science)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5 text-base sm:text-lg text-[#2A2A2A] leading-relaxed">
              <p>
                I&apos;m <strong className="font-semibold">Taskeen Shaikh</strong>, a
                2nd-year B.Tech Computer Science Engineering student specializing in Data
                Science, based in Navi Mumbai, India.
              </p>
              <p className="text-[#555555]">
                My interest sits at the intersection of analytical thinking and
                expressive software engineering. Whether I am cleaning datasets to uncover
                statistical patterns or designing an editorial web interface, I care
                deeply about clarity, structure, and building tools that feel purposeful.
              </p>
              <p className="text-[#555555]">
                Beyond coursework, I enjoy participating in hackathons and collaborative
                technical initiatives—where rapid prototyping, teamwork, and real-world
                problem statements push me to grow as both a developer and a data
                practitioner.
              </p>
            </div>

            {/* Education & Academic Timeline */}
            <div className="bg-white/80 border border-[#111111]/10 p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                Education & Academic Standing
              </p>
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#111111]/10">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl">
                    B.Tech — Computer Science Engineering (Data Science)
                  </h2>
                  <p className="text-sm text-[#555555] mt-1">
                    Currently in 2nd Year · {profile.location}
                  </p>
                </div>
                <span className="inline-flex self-start px-3.5 py-1.5 rounded-full bg-[#111111] text-[#F8F7F3] text-xs font-mono">
                  2nd Year
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                <div className="p-4 bg-[#F8F7F3] border border-[#111111]/8">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#777777]">
                    First Semester
                  </p>
                  <p className="font-serif text-4xl mt-1">9.50</p>
                  <p className="text-xs text-[#555555] mt-1">SGPA</p>
                </div>
                <div className="p-4 bg-[#F8F7F3] border border-[#111111]/8">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#777777]">
                    Second Semester
                  </p>
                  <p className="font-serif text-4xl mt-1">9.86</p>
                  <p className="text-xs text-[#555555] mt-1">SGPA</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Journey Pillars */}
        <div className="mt-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
                Focus Areas
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl mt-2">
                My Learning <span className="italic">Journey</span>
              </h2>
            </div>
            <Link
              to="/skills"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider border-b border-[#111111]/30 pb-1 hover:border-[#111111]"
            >
              <span>Explore Toolkit</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {journeyPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-white/75 border border-[#111111]/10 p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-2.5 rounded-xl bg-[#F3F1FA] text-[#111111]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#777777]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl">{pillar.title}</h3>
                  <p className="text-sm text-[#555555] mt-3 leading-relaxed">
                    {pillar.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
