import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, Eye, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, CertificateRecord } from '../data/certifications';
import { SectionHeading } from '../components/SectionHeading';

interface CertificationsSectionProps {
  onSelectCertificate: (cert: CertificateRecord) => void;
}

type CertFilter = 'all' | 'internship-course' | 'events' | 'workshops-webinars';

const CERT_FILTERS: { key: CertFilter; label: string }[] = [
  { key: 'all', label: 'All Records (8)' },
  { key: 'internship-course', label: 'Internship & Course' },
  { key: 'events', label: 'Hackathons & Challenges' },
  { key: 'workshops-webinars', label: 'Workshops & Webinars' },
];

export function CertificationsSection({ onSelectCertificate }: CertificationsSectionProps) {
  const [filter, setFilter] = useState<CertFilter>('all');

  const visibleCerts = CERTIFICATIONS.filter((cert) => {
    if (filter === 'all') return true;
    if (filter === 'internship-course')
      return cert.category === 'Internship' || cert.category === 'Course';
    if (filter === 'events')
      return cert.category === 'Hackathon' || cert.category === 'Competition';
    return cert.category === 'Workshop' || cert.category === 'Webinar';
  });

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-24 bg-[#10121A]/55 border-y border-white/5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Certifications & Achievements"
            title="Verified certificates & technical participation."
            subtitle="Structured text-based certificate records representing completed training, hackathons, workshops, and webinars. Click any card to preview."
          />

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
            {CERT_FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  aria-pressed={active}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/25'
                      : 'border border-white/10 bg-[#151823] text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F7]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCerts.map((cert, idx) => (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => onSelectCertificate(cert)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151823] p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/55 hover:shadow-xl hover:shadow-[#8B5CF6]/10"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] text-[#c4b5fd] transition-colors group-hover:border-[#8B5CF6]/60">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#10121A] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#A1A1AA]">
                    {cert.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-bold leading-snug text-[#F5F5F7] group-hover:text-[#c4b5fd]">
                  {cert.title}
                </h3>

                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#93c5fd]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{cert.issuer}</span>
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {cert.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-3 text-[11px] text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1">
                  {cert.year ? (
                    <>
                      <Calendar className="h-3 w-3 text-[#8B5CF6]" aria-hidden="true" />
                      {cert.year}
                    </>
                  ) : (
                    cert.recordType
                  )}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[#F5F5F7] group-hover:text-[#c4b5fd]">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
