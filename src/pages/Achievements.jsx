import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import {
  academicAchievements,
  hackathons,
  experiences,
} from '../data/achievements';

export default function Achievements() {
  return (
    <PageTransition className="bg-[#F8F7F3] text-[#111111] min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-20 editorial-grain overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="border-b border-[#111111]/12 pb-8 sm:pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
            Milestones & Experience
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl mt-3 leading-[1.08]">
            Achievements &{' '}
            <span className="italic">Experience</span>
          </h1>
        </div>

        {/* Academic Achievements */}
        <section className="mt-10 sm:mt-14">
          <div className="flex items-baseline justify-between mb-6 sm:mb-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#777777]">
              Academic Achievements
            </h2>
            <span className="font-mono text-xs text-[#777777]">01 — 04</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {academicAchievements.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-white/80 border border-[#111111]/10 p-5 sm:p-8 flex flex-col justify-between"
              >
                <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 bg-[#F3F1FA] text-[#111111]">
                      {item.tag}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl mt-3">
                      {item.title}
                    </h3>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <span className="font-serif text-3xl sm:text-5xl leading-none text-[#111111]">
                      {item.number}
                    </span>
                    <span className="block font-mono text-[10px] tracking-widest text-[#777777] mt-1">
                      {item.unit}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-[#555555] mt-5 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Dark Editorial Contrast Band: Experience & Hackathons */}
        <section className="mt-16 bg-[#080808] text-white p-6 sm:p-12 dark-grain">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Experience */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C4B5FD]">
                Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl mt-3 mb-8">
                Roles & <span className="italic">Contributions</span>
              </h2>

              <div className="space-y-6 border-l border-white/15 pl-6">
                {experiences.map((exp) => (
                  <div key={exp.role + exp.organization} className="relative">
                    <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#C4B5FD]" />
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-white/50">
                      <span>{exp.type}</span>
                      <span>{exp.number}</span>
                    </div>
                    <h3 className="font-serif text-2xl mt-2">{exp.role}</h3>
                    <p className="text-sm text-[#C4B5FD] mt-0.5">
                      {exp.organization}
                    </p>
                    <p className="text-sm text-white/70 mt-3 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hackathons */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C4B5FD]">
                Hackathons
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl mt-3 mb-8">
                National-Level <span className="italic">Participation</span>
              </h2>

              <div className="space-y-6">
                {hackathons.map((hack) => (
                  <div
                    key={hack.title}
                    className="border border-white/12 bg-white/[0.03] p-6"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-white/50">
                      <span>{hack.number}</span>
                      <span className="px-2.5 py-0.5 border border-white/20 text-white/80">
                        {hack.role}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl mt-3">{hack.title}</h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD] mt-1">
                      {hack.scope}
                    </p>
                    <p className="text-sm text-white/70 mt-3 leading-relaxed">
                      {hack.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
