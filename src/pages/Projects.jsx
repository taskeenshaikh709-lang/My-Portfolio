import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Clock } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import PageTransition from '../components/PageTransition';
import { ProjectVisual } from '../components/EditorialArtwork';
import { projects } from '../data/projects';

function ProjectActionBar({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 mt-5">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#080808] text-xs font-medium hover:bg-[#C4B5FD] transition-colors"
      >
        <GithubIcon className="w-3.5 h-3.5" />
        <span>View Source Code</span>
      </a>

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FACC15] text-[#080808] text-xs font-medium hover:bg-[#FDE047] transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Live Demo</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 text-white/55 text-xs font-mono">
          <Clock className="w-3 h-3" />
          <span>Demo Coming Soon</span>
        </span>
      )}

      <Link
        to={`/projects/${project.id}`}
        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-white/20 text-white text-xs font-mono uppercase tracking-wider hover:border-white hover:bg-white/10 transition-colors"
      >
        <span>View Project</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}

export default function Projects() {
  const [hoveredId, setHoveredId] = useState(null);

  // Asymmetric fragmented layout spans for desktop
  const spanClasses = [
    'lg:col-span-7 lg:translate-y-0', // 01 BloodLink (featured wide)
    'lg:col-span-5 lg:translate-y-12', // 02 TripWise (offset down)
    'lg:col-span-5 lg:-translate-y-2', // 03 WeatherWise
    'lg:col-span-7 lg:translate-y-8', // 04 InsightHub
    'lg:col-span-6 lg:translate-y-0', // 05 Spotify Clone
    'lg:col-span-6 lg:translate-y-10', // 06 CareCircle
    'lg:col-span-8 lg:col-start-3 lg:mt-6', // 07 AccessApply
  ];

  const aspectClasses = [
    'aspect-[16/10]',
    'aspect-[4/3]',
    'aspect-[4/3]',
    'aspect-[16/9]',
    'aspect-[5/4]',
    'aspect-[4/3]',
    'aspect-[16/9]',
  ];

  return (
    <PageTransition className="bg-[#080808] text-white min-h-screen pt-28 sm:pt-36 pb-24 dark-grain">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Reference 2 Top Archival Metadata */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-white/45 mb-8">
          <span>SOURCE / ARCHIVE / WORKS</span>
          <span className="hidden sm:inline">TASKEEN SHAIKH</span>
          <span>01 — 07</span>
        </div>

        {/* Reference 2 Editorial Serif Header + Two-Column Archival Intro */}
        <div className="border-b border-white/12 pb-12">
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight">
            Repository of <span className="italic">Works</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-8 text-xs sm:text-sm text-white/60 leading-relaxed">
            <p className="md:col-span-4 font-mono text-[12px] text-white/55">
              This archive presents a curated collection of software engineering,
              full-stack web, and exploratory data science projects built during
              my undergraduate studies.
            </p>
            <p className="md:col-span-4 font-mono text-[12px] text-white/55">
              Each entry is documented with its core stack, architectural intent,
              source repository, and live preview status—arranged as an
              experimental, asymmetric studio index.
            </p>
            <div className="md:col-span-4 md:text-right font-mono text-[11px] uppercase tracking-widest text-white/40">
              <p>Archive Assemblage</p>
              <p className="text-[#C4B5FD] mt-1">2024 — 2026</p>
            </div>
          </div>
        </div>

        {/* Fragmented Asymmetric Project Gallery */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-16 items-start">
          {projects.map((project, idx) => {
            const isHovered = hoveredId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`relative group ${spanClasses[idx] || 'lg:col-span-6'}`}
              >
                {/* Overlapping Floating Spec Card (Reference 2 blue/accent detail) */}
                <div className="relative">
                  <Link
                    to={`/projects/${project.id}`}
                    className={`block relative overflow-hidden ${
                      aspectClasses[idx] || 'aspect-[4/3]'
                    } transition-transform duration-500 ${
                      isHovered ? '-translate-y-1' : ''
                    }`}
                  >
                    <ProjectVisual project={project} />
                  </Link>

                  {/* Floating Blue/Accent Spec Tag overlapping bottom-right on desktop */}
                  <div
                    className="hidden sm:block sm:absolute -bottom-5 right-4 z-20 w-52 p-3.5 rounded-lg text-white shadow-2xl border border-white/15 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1"
                    style={{
                      backgroundColor:
                        idx === 0 ? '#1D4ED8' : 'rgba(18, 18, 22, 0.92)',
                    }}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-white/75">
                      <span>SPEC // {project.number}</span>
                      <span>{project.year}</span>
                    </div>
                    <p className="text-xs font-medium mt-1.5 leading-snug">
                      {project.category}
                    </p>
                  </div>
                </div>

                {/* Project Metadata & Actions */}
                <div className="mt-7 sm:mt-8 pr-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#C4B5FD]">
                      {project.number}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl tracking-tight group-hover:text-[#C4B5FD] transition-colors">
                      <Link to={`/projects/${project.id}`}>{project.title}</Link>
                    </h2>
                  </div>

                  <p className="text-xs font-mono uppercase tracking-wider text-white/50 mt-1">
                    {project.subtitle}
                  </p>

                  <p className="text-sm text-white/75 mt-3 leading-relaxed max-w-xl">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] font-mono border border-white/12 bg-white/[0.03] text-white/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ProjectActionBar project={project} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
}
