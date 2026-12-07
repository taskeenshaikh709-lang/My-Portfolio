import { Link, useLocation } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { profile } from '../data/profile';

export default function Footer() {
  const location = useLocation();
  const isDarkRoute =
    location.pathname.startsWith('/projects') ||
    location.pathname.startsWith('/skills');

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`border-t transition-colors ${
        isDarkRoute
          ? 'bg-[#080808] text-white border-white/10'
          : 'bg-[#F8F7F3] text-[#111111] border-[#111111]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="font-serif text-2xl font-semibold tracking-tight">
              {profile.name}
            </Link>
            <p
              className={`text-sm ${
                isDarkRoute ? 'text-white/65' : 'text-[#555555]'
              }`}
            >
              B.Tech CSE | Data Science
            </p>
            <p
              className={`font-mono text-xs tracking-wider uppercase ${
                isDarkRoute ? 'text-white/45' : 'text-[#777777]'
              }`}
            >
              {profile.location} · {profile.coordinates}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 grid grid-cols-2 gap-y-2 gap-x-6 text-sm">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About' },
              { to: '/projects', label: 'Projects' },
              { to: '/skills', label: 'Skills' },
              { to: '/achievements', label: 'Achievements' },
              { to: '/contact', label: 'Contact' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors ${
                  isDarkRoute
                    ? 'text-white/65 hover:text-white'
                    : 'text-[#555555] hover:text-[#111111]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-4">
            <div className="flex items-center gap-3">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className={`p-2.5 rounded-full border transition-all hover:-translate-y-0.5 ${
                  isDarkRoute
                    ? 'border-white/15 text-white/80 hover:text-white hover:border-white/40'
                    : 'border-[#111111]/15 text-[#111111]/80 hover:text-[#111111] hover:border-[#111111]/40'
                }`}
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className={`p-2.5 rounded-full border transition-all hover:-translate-y-0.5 ${
                  isDarkRoute
                    ? 'border-white/15 text-white/80 hover:text-white hover:border-white/40'
                    : 'border-[#111111]/15 text-[#111111]/80 hover:text-[#111111] hover:border-[#111111]/40'
                }`}
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div
          className={`mt-10 pt-6 border-t flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs ${
            isDarkRoute
              ? 'border-white/10 text-white/45'
              : 'border-[#111111]/10 text-[#777777]'
          }`}
        >
          <p>© {currentYear} Taskeen Shaikh. All rights reserved.</p>
          <p className="font-mono tracking-wide">
            Editorial Portfolio · Built with React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
