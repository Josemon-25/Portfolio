import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Maximize2,
  X,
  ZoomIn,
} from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { useModalEscapeAndLock } from '../hooks/useModalEscapeAndLock';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const STATUS_BADGE_MAP: Record<ProjectItem['statusTone'], string> = {
  wip: 'border-amber-400/35 bg-amber-500/10 text-amber-200',
  built: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200',
  academic: 'border-[#3B82F6]/40 bg-[#3B82F6]/15 text-blue-200',
  experiment: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-violet-200',
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [zoomedImage, setZoomedImage] = useState(false);

  useModalEscapeAndLock(Boolean(project), () => {
    if (zoomedImage) {
      setZoomedImage(false);
    } else {
      onClose();
    }
  });

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            if (zoomedImage) {
              setZoomedImage(false);
            } else {
              onClose();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/10 bg-[#10121A] shadow-2xl shadow-black/70"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#10121A]/95 px-5 py-4 backdrop-blur-md sm:px-7 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#8B5CF6]">
                    PROJECT {project.number}
                  </span>
                  <span className="text-xs text-[#A1A1AA]">•</span>
                  <span className="text-xs font-medium text-[#A1A1AA]">
                    {project.category}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      STATUS_BADGE_MAP[project.statusTone]
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-[#F5F5F7] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#A1A1AA]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#151823] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/60 hover:text-[#F5F5F7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-5 sm:p-7">
              {/* Verified Image / Screenshot when available */}
              {project.image && (
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#08090D]">
                  <div className="relative group">
                    <img
                      src={project.image.src}
                      alt={project.image.alt}
                      className="max-h-80 w-full object-contain bg-[#F8FAFC] p-3"
                    />
                    <button
                      type="button"
                      onClick={() => setZoomedImage(true)}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#08090D]/85 px-3 py-1.5 text-xs font-medium text-[#F5F5F7] backdrop-blur-md transition-all hover:border-[#8B5CF6] hover:bg-[#151823]"
                    >
                      <ZoomIn className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      Enlarge Diagram
                    </button>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-xs text-[#A1A1AA]">
                    <span>{project.image.caption}</span>
                    <button
                      type="button"
                      onClick={() => setZoomedImage(true)}
                      className="inline-flex items-center gap-1 text-[#c4b5fd] hover:underline"
                    >
                      <Maximize2 className="h-3 w-3" />
                      Fullscreen
                    </button>
                  </div>
                </div>
              )}

              {/* Architecture Quick Strip */}
              <div className="grid gap-3 sm:grid-cols-3">
                {project.architectureSummary.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/8 bg-[#151823] p-4"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#F5F5F7]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Overview & Motivation */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-[#151823]/70 p-5">
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#c4b5fd]">
                    Project Overview
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E4E4E7]">
                    {project.overview}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-[#151823]/70 p-5">
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#93c5fd]">
                    Problem & Motivation
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E4E4E7]">
                    {project.motivation}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div className="rounded-2xl border border-white/8 bg-[#151823]/70 p-5">
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-[#F5F5F7]">
                  <Layers className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  Key Capabilities & Implementation Details
                </h4>
                <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D8]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Technologies & Areas
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-[#151823] px-3 py-1 text-xs font-medium text-[#F5F5F7]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Honest Note if present */}
              {project.honestNote && (
                <div className="flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/5 p-4 text-xs leading-relaxed text-amber-100/90">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                  <p>{project.honestNote}</p>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-xs text-[#A1A1AA]">{project.githubNote}</p>

                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/20 transition-all hover:brightness-110 active:scale-[0.98]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      View Repository
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-white/15 bg-[#151823] px-4 py-2.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-white/30 hover:bg-white/5"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Enlarged Image Lightbox */}
          {zoomedImage && project.image && (
            <div
              onClick={(e) => {
                e.stopPropagation();
                setZoomedImage(false);
              }}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            >
              <button
                type="button"
                onClick={() => setZoomedImage(false)}
                aria-label="Close enlarged diagram"
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#151823] text-white hover:border-[#8B5CF6]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={project.image.src}
                alt={project.image.alt}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[90vh] max-w-[95vw] rounded-2xl bg-white p-3 object-contain shadow-2xl"
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
