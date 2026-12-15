import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, ChevronLeft, ChevronRight, ShieldCheck, X } from 'lucide-react';
import { CertificateRecord } from '../data/certifications';
import { useModalEscapeAndLock } from '../hooks/useModalEscapeAndLock';

interface CertificateModalProps {
  certificate: CertificateRecord | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CertificateModal({
  certificate,
  onClose,
  onNavigate,
}: CertificateModalProps) {
  useModalEscapeAndLock(Boolean(certificate), onClose);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            key={certificate.id}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/12 bg-[#10121A] shadow-2xl shadow-black/70"
          >
            {/* Certificate Visual Frame */}
            <div className="relative border-b border-white/10 bg-gradient-to-br from-[#151823] via-[#10121A] to-[#08090D] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3 py-1 text-xs font-medium text-[#c4b5fd]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{certificate.category}</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#151823] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Structured Certificate Card Mockup (Text-Based Verified Record) */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#08090D]/80 p-6 sm:p-7">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  <span>Verified Record</span>
                  <span>{certificate.recordType}</span>
                </div>

                <h3
                  id="cert-modal-title"
                  className="mt-4 font-display text-2xl font-bold leading-snug text-[#F5F5F7] sm:text-[1.7rem]"
                >
                  {certificate.title}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5 text-[#E4E4E7]">
                    <ShieldCheck className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                    {certificate.issuer}
                  </span>
                  {certificate.year && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                      {certificate.year}
                    </span>
                  )}
                </div>

                <div className="mt-5 border-t border-white/8 pt-4 text-xs text-[#A1A1AA]">
                  Recipient: <span className="font-semibold text-[#F5F5F7]">Josemon James</span>
                </div>
              </div>
            </div>

            {/* Details & Controls */}
            <div className="space-y-4 p-6 sm:px-8 sm:py-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Summary
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#E4E4E7]">
                  {certificate.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Context
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {certificate.verifiedContext}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('prev')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#151823] px-3 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/50"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('next')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#151823] px-3 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/50"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-[#F5F5F7] transition-colors hover:bg-white/15"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
