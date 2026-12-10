import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { SkillPanelArtwork } from '../components/EditorialArtwork';
import { skillChapters } from '../data/skills';

export default function Skills() {
  return (
    <PageTransition className="bg-[#080808] text-white min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-24 dark-grain overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-white/12 pb-8 sm:pb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
              Capabilities & Stack
            </p>
            <h1 className="font-serif italic text-3xl sm:text-5xl lg:text-6xl mt-3 tracking-tight">
              My Toolkit.
            </h1>
            <p className="text-sm sm:text-lg text-white/65 mt-2.5">
              Technologies, tools and ideas I work with.
            </p>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-mono text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white" />
              Experienced
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full border border-[#C4B5FD]" />
              Currently Learning
            </span>
          </div>
        </div>

        {/* Vertical Fragmented Image Columns */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-10 sm:gap-y-12 items-start">
          {skillChapters.map((cat, idx) => (
            <motion.section
              key={cat.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 5) * 0.06 }}
              className={`group flex flex-col ${cat.offsetClass}`}
            >
              {/* Vertical Panel with Overlapping Chapter Badge */}
              <div className="relative">
                <div
                  className={`w-full h-36 sm:h-52 ${cat.heightClass} overflow-hidden border border-white/12 transition-transform duration-500 group-hover:-translate-y-1.5`}
                >
                  <SkillPanelArtwork
                    theme={cat.panelTheme}
                    accent={cat.accent}
                    number={cat.number}
                  />
                </div>

                {/* Overlapping Chapter Label Box */}
                <div
                  className="relative -mt-5 mx-2 bg-[#080808] border px-3 py-1.5 text-center shadow-lg transition-colors"
                  style={{ borderColor: cat.accent }}
                >
                  <span className="font-serif italic text-base sm:text-lg text-white">
                    {cat.chapter}
                  </span>
                </div>
              </div>

              {/* Category Heading & Skill List */}
              <div className="mt-4 px-1">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/45">
                  <span>{cat.number}</span>
                  <span>{cat.status}</span>
                </div>
                <h2 className="text-sm font-semibold tracking-wide text-white mt-1.5">
                  {cat.title}
                </h2>
                <p className="text-xs text-white/50 mt-0.5">{cat.subtitle}</p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-3">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-2 text-xs text-white/80"
                    >
                      <span className="leading-snug">{skill.name}</span>
                      <span
                        title={skill.level}
                        className={`shrink-0 w-2 h-2 rounded-full ${
                          skill.level === 'Learning'
                            ? 'border border-[#C4B5FD]'
                            : 'bg-white/85'
                        }`}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
