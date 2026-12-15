import { motion } from 'framer-motion';
import { Award, Briefcase, CheckCircle2, Clock } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/experienceEducation';
import { SectionHeading } from '../components/SectionHeading';

interface ExperienceSectionProps {
  onOpenInternshipCertificate: () => void;
}

export function ExperienceSection({ onOpenInternshipCertificate }: ExperienceSectionProps) {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Internship Experience"
          title="Early exposure to professional practice."
          subtitle="Structured technical learning and practical industry exposure alongside undergraduate studies."
        />

        <div className="mt-12 space-y-6">
          {EXPERIENCE_LIST.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Timeline Vertical Line & Node */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-2 top-2 w-px bg-gradient-to-b from-[#8B5CF6] via-[#3B82F6]/50 to-transparent sm:left-3"
              />
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#8B5CF6] bg-[#08090D] sm:left-1"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#151823] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-white/8 pb-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3 py-1 text-xs font-medium text-[#c4b5fd]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        Internship
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#10121A] px-3 py-1 text-xs text-[#A1A1AA]">
                        <Clock className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                        {exp.duration}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5F7]">
                      {exp.organization}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#93c5fd]">
                      {exp.role} • {exp.mode}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenInternshipCertificate}
                    className="inline-flex items-center gap-2 self-start rounded-2xl border border-white/12 bg-[#10121A] px-4 py-2.5 text-xs font-semibold text-[#F5F5F7] transition-all hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15 sm:self-center"
                  >
                    <Award className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                    View Internship Certificate
                  </button>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                  {exp.description}
                </p>

                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-2xl border border-white/6 bg-[#10121A]/80 p-4 text-xs leading-relaxed text-[#D4D4D8]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
