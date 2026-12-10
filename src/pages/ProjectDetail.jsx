import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Clock, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import PageTransition from '../components/PageTransition';
import { ProjectVisual } from '../components/EditorialArtwork';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <PageTransition className="bg-[#080808] text-white min-h-screen pt-36 pb-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-white/50">
            404 // Archive Entry Not Found
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl">Project not found</h1>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#080808] text-xs font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="bg-[#080808] text-white min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-24 dark-grain overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/60 hover:text-white transition-colors py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>

        {/* Title & Metadata */}
        <div className="mt-6 sm:mt-8 border-b border-white/12 pb-8 sm:pb-10">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-mono uppercase tracking-[0.18em] text-[#C4B5FD]">
            <span>PROJECT {project.number}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl mt-4">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-white/65 mt-2">
            {project.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-7">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#080808] text-xs sm:text-sm font-medium hover:bg-[#C4B5FD] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View Source Code</span>
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FACC15] text-[#080808] text-xs sm:text-sm font-medium hover:bg-[#FDE047] transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-white/60 text-xs font-mono">
                <Clock className="w-4 h-4" />
                <span>Demo Coming Soon</span>
              </span>
            )}
          </div>
        </div>

        {/* Visual Showcase */}
        <div className="mt-10 aspect-[16/9] max-h-[480px] w-full overflow-hidden">
          <ProjectVisual project={project} />
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                Overview
              </h2>
              <p className="text-base text-white/80 leading-relaxed mt-3">
                {project.fullDescription}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                Key Features
              </h2>
              <ul className="mt-4 space-y-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm text-white/75"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C4B5FD] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-white/12 bg-white/[0.03] p-6 space-y-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-xs font-mono border border-white/15 bg-white/[0.04] text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-2 text-xs font-mono text-white/60">
                <div className="flex justify-between">
                  <span>ARCHIVE NO.</span>
                  <span className="text-white">{project.number}</span>
                </div>
                <div className="flex justify-between">
                  <span>CATEGORY</span>
                  <span className="text-white">{project.category}</span>
                </div>
                <div className="flex justify-between">
                  <span>DEPLOYMENT</span>
                  <span className="text-white">
                    {project.liveUrl ? 'Live' : 'Coming Soon'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
