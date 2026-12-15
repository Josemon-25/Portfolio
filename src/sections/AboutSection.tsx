import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Languages, Target } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { SectionHeading } from '../components/SectionHeading';

export function AboutSection() {
  const { identity } = PORTFOLIO_CONFIG;

  const scrollToEducation = () => {
    const el = document.getElementById('education');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className="relative py-20 sm:py-24 bg-[#10121A]/55 border-y border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Learning by building, refining through experimentation."
          subtitle="An Information Technology undergraduate focused on turning curiosity into practical, well-engineered digital products."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Editorial Narrative Block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/8 bg-[#151823]/80 p-6 sm:p-8 space-y-4">
              {identity.aboutParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#D4D4D8] sm:text-[1.03rem]"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Career Objective & Languages Strip */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-[#151823]/80 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c4b5fd]">
                  <Target className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  Career Objective
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {identity.careerObjective}
                </p>
              </div>

              <div className="rounded-2xl border border-white/8 bg-[#151823]/80 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#93c5fd]">
                    <Languages className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                    Languages Spoken
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {identity.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-white/10 bg-[#10121A] px-3 py-1 text-xs font-medium text-[#F5F5F7]"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-xs text-[#A1A1AA]">
                  Based in {identity.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Academic Highlights Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-3xl border border-white/10 bg-[#151823] p-6">
              <div className="flex items-center gap-2.5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6]/25 to-[#3B82F6]/25 border border-white/10">
                  <GraduationCap className="h-5 w-5 text-[#c4b5fd]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#F5F5F7]">
                    Academic Highlights
                  </h3>
                  <p className="text-xs text-[#A1A1AA]">Verified educational milestones</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {identity.academicHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/6 bg-[#10121A]/90 px-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#F5F5F7]">{item.label}</p>
                      <p className="mt-0.5 text-xs text-[#A1A1AA]">{item.detail}</p>
                    </div>
                    <span className="shrink-0 font-display text-xl font-bold gradient-text">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={scrollToEducation}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#10121A] px-4 py-3 text-xs font-semibold text-[#F5F5F7] transition-all hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/10"
              >
                Explore Full Academic Timeline
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
