import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Info, Linkedin, X } from 'lucide-react';
import { useModalEscapeAndLock } from '../hooks/useModalEscapeAndLock';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

interface SocialPlaceholderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SocialPlaceholderModal({ isOpen, onClose }: SocialPlaceholderModalProps) {
  useModalEscapeAndLock(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="linkedin-placeholder-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/12 bg-[#10121A] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#3B82F6]/35 bg-[#3B82F6]/15 text-[#60a5fa]">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close LinkedIn placeholder info"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#151823] text-[#A1A1AA] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="linkedin-placeholder-title"
              className="mt-4 font-display text-xl font-bold text-[#F5F5F7]"
            >
              LinkedIn Profile Placeholder
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              A verified LinkedIn profile URL has not been added yet. Rather than linking to an
              invented or broken URL, this placeholder is ready to activate as soon as you add your
              LinkedIn address in{' '}
              <code className="rounded bg-[#151823] px-1.5 py-0.5 font-mono text-xs text-[#c4b5fd]">
                src/data/portfolioConfig.ts
              </code>
              .
            </p>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-white/8 bg-[#151823] p-3.5 text-xs text-[#D4D4D8]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
              <span>
                In the meantime, you can explore verified code repositories directly on GitHub.
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <a
                href={PORTFOLIO_CONFIG.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
              >
                Open GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/10 bg-[#151823] px-4 py-2 text-xs font-medium text-[#F5F5F7] hover:bg-white/5"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
