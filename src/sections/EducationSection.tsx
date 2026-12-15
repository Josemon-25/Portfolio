import { motion } from 'framer-motion';
import { Award, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_LIST } from '../data/experienceEducation';
import { SectionHeading } from '../components/SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation & milestones."
          subtitle="Pursuing a B.Tech in Information Technology following strong higher secondary academic performance in Computer Science."
        />

        <div className="mt-12 space-y-6">
          {EDUCATION_LIST.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Timeline Connector */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-2 top-2 w-px bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6]/45 to-transparent sm:left-3"
              />
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#3B82F6] bg-[#08090D] sm:left-1"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#151823] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-white/8 pb-5 lg:flex-row lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/35 bg-[#3B82F6]/10 px-3 py-1 text-xs font-medium text-[#bfdbfe]">
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#A1A1AA]">
                        <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                        {edu.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-[#F5F5F7] sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#D4D4D8]">{edu.institution}</p>
                  </div>

                  <div className="self-start rounded-2xl border border-white/10 bg-[#10121A] px-4 py-2.5 text-xs font-medium text-[#c4b5fd] lg:self-center">
                    {edu.status}
                  </div>
                </div>

                {/* Special Academic Score Callout for Plus Two */}
                {edu.id === 'sshss-plus-two' && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center justify-between rounded-2xl border border-[#8B5CF6]/30 bg-gradient-to-r from-[#8B5CF6]/15 to-transparent px-5 py-4">
                      <div className="flex items-center gap-3">
                        <Award className="h-5 w-5 text-[#c4b5fd]" aria-hidden="true" />
                        <span className="text-sm font-medium text-[#F5F5F7]">
                          Overall Score
                        </span>
                      </div>
                      <span className="font-display text-2xl font-bold gradient-text">
                        95%
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl border border-[#3B82F6]/30 bg-gradient-to-r from-[#3B82F6]/15 to-transparent px-5 py-4">
                      <div className="flex items-center gap-3">
                        <Award className="h-5 w-5 text-[#93c5fd]" aria-hidden="true" />
                        <span className="text-sm font-medium text-[#F5F5F7]">
                          Computer Science
                        </span>
                      </div>
                      <span className="font-display text-2xl font-bold gradient-text">
                        199 / 200
                      </span>
                    </div>
                  </div>
                )}

                <ul className="mt-5 space-y-2.5">
                  {edu.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]"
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
