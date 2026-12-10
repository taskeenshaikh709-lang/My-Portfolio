import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isDarkRoute =
    location.pathname.startsWith('/projects') ||
    location.pathname.startsWith('/skills');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDarkRoute
            ? 'bg-[#080808]/85 backdrop-blur-md border-b border-white/10'
            : 'bg-[#F8F7F3]/85 backdrop-blur-md border-b border-[#111111]/8'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className={`font-serif text-xl sm:text-2xl font-semibold tracking-tight transition-colors ${
            isDarkRoute ? 'text-white' : 'text-[#111111]'
          }`}
        >
          {profile.brandMark}
        </Link>

        {/* Center Pill Navigation (Reference 1 style) */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full border transition-colors ${
            isDarkRoute
              ? 'bg-white/5 border-white/12 backdrop-blur-md'
              : 'bg-white/75 border-[#111111]/8 shadow-[0_4px_24px_rgba(17,17,17,0.04)] backdrop-blur-md'
          }`}
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? isDarkRoute
                      ? 'bg-white text-[#080808]'
                      : 'bg-[#111111] text-[#F8F7F3]'
                    : isDarkRoute
                    ? 'text-white/70 hover:text-white hover:bg-white/8'
                    : 'text-[#555555] hover:text-[#111111] hover:bg-[#111111]/5'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2.5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border transition-colors ${
              isDarkRoute
                ? 'border-white/15 text-white bg-white/5 hover:bg-white/10'
                : 'border-[#111111]/12 text-[#111111] bg-white/80 hover:bg-white'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className={`lg:hidden border-b px-5 py-6 ${
              isDarkRoute
                ? 'bg-[#080808]/95 border-white/10 text-white backdrop-blur-xl'
                : 'bg-[#F8F7F3]/95 border-[#111111]/10 text-[#111111] backdrop-blur-xl'
            }`}
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? isDarkRoute
                          ? 'bg-white text-[#080808]'
                          : 'bg-[#111111] text-[#F8F7F3]'
                        : isDarkRoute
                        ? 'text-white/75 hover:bg-white/8'
                        : 'text-[#555555] hover:bg-[#111111]/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
