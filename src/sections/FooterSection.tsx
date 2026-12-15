import { ArrowUp, ExternalLink, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

export function FooterSection() {
  const { identity, social } = PORTFOLIO_CONFIG;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#08090D] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8B5CF6]/40 bg-[#151823] font-display text-xs font-bold text-[#F5F5F7]">
              {identity.monogram}
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[#F5F5F7]">{identity.name}</p>
              <p className="text-xs text-[#A1A1AA]">{identity.designation}</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#71717A]">
            &copy; {currentYear} {identity.name}. Crafted with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={social.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#151823] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>

          <a
            href={social.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#151823] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#3B82F6]"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            LinkedIn
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#10121A] px-3.5 py-2 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
