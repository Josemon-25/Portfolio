import { motion } from 'framer-motion';
import { BookOpen, Code2, Compass, Cpu, Film, Sparkles } from 'lucide-react';
import { BEYOND_CODING_INTERESTS, InterestItem } from '../data/experienceEducation';
import { SectionHeading } from '../components/SectionHeading';

function InterestIcon({ name }: { name: InterestItem['iconName'] }) {
  const cls = 'h-5 w-5 text-[#c4b5fd]';
  switch (name) {
    case 'film':
      return <Film className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function BeyondCodingSection() {
  return (
    <section
      id="beyond-coding"
      className="relative py-20 sm:py-24 bg-[#10121A]/55 border-y border-white/5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Beyond Coding"
          title="Curiosity, creativity, and perspective."
          subtitle="What keeps me inspired outside coursework—stories, exploration, and continuous technological discovery."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BEYOND_CODING_INTERESTS.map((interest, idx) => (
            <motion.div
              key={interest.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group rounded-2xl border border-white/8 bg-[#151823] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/45"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] transition-colors group-hover:border-[#8B5CF6]/50">
                <InterestIcon name={interest.iconName} />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#F5F5F7]">
                {interest.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {interest.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
