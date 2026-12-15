import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { HeroVisual } from '../components/HeroVisual';

export function HeroSection() {
  const { identity, social } = PORTFOLIO_CONFIG;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle Animated Background Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-pattern absolute inset-0 opacity-40" />
        <motion.div
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#8B5CF6]/15 blur-[120px]"
        />
        <motion.div
          animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute right-0 top-32 h-96 w-96 rounded-full bg-[#3B82F6]/15 blur-[130px]"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Side: Identity & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#151823]/90 px-3.5 py-1.5 text-xs font-medium text-[#E4E4E7] transition-all hover:border-[#8B5CF6]/70 hover:bg-[#8B5CF6]/15"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8B5CF6] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8B5CF6]" />
              </span>
              <span>{identity.statusBadge}</span>
              <Sparkles className="h-3 w-3 text-[#c4b5fd] transition-transform group-hover:rotate-12" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#10121A] px-3 py-1.5 text-xs text-[#A1A1AA]">
              <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              {identity.location}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-7"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#c4b5fd]">
              HELLO, I&apos;M
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl lg:text-6xl">
              {identity.name.toUpperCase()}
            </h1>
            <p className="mt-2 font-display text-lg font-semibold uppercase tracking-[0.14em] text-[#60a5fa] sm:text-xl">
              {identity.designation.toUpperCase()}
            </p>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-6 max-w-2xl font-display text-2xl font-semibold leading-snug gradient-text sm:text-3xl"
          >
            &ldquo;{identity.headline}&rdquo;
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {identity.shortIntro}
          </motion.p>

          {/* Primary CTAs & Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/25 transition-all hover:brightness-110 active:scale-[0.98]"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#151823]/90 px-6 py-3.5 text-sm font-semibold text-[#F5F5F7] transition-all hover:border-[#8B5CF6]/60 hover:bg-[#151823] active:scale-[0.98]"
            >
              Let&apos;s Connect
              <ArrowDownRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#F5F5F7]" />
            </button>

            <div className="flex items-center gap-2.5 pl-1">
              <a
                href={social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile (opens in new tab)"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-[#151823] text-[#F5F5F7] transition-all hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15 active:scale-95"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile (opens in new tab)"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-[#151823] text-[#F5F5F7] transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]/15 active:scale-95"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Abstract Developer Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
