import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_CATEGORIES, SkillLevelLabel } from '../data/skills';
import { SectionHeading } from '../components/SectionHeading';
import { SkillIcon } from '../components/SkillIcon';

const LEVEL_STYLES: Record<SkillLevelLabel, string> = {
  'Project Experience': 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#ddd6fe]',
  'Familiar With': 'border-[#3B82F6]/40 bg-[#3B82F6]/15 text-[#bfdbfe]',
  Learning: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200',
  Exploring: 'border-white/15 bg-white/[0.06] text-[#D4D4D8]',
};

export function SkillsSection() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(SKILL_CATEGORIES[0].id);

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === selectedCategoryId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies I build with and explore."
          subtitle="Select a category to inspect the languages, frameworks, and tools I work with—labeled honestly by actual experience and learning stage."
        />

        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategoryId(category.id)}
                className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white shadow-lg shadow-[#8B5CF6]/20'
                    : 'border border-white/10 bg-[#151823] text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F7]'
                }`}
              >
                <span className="hidden sm:inline">{category.label}</span>
                <span className="sm:hidden">{category.shortLabel}</span>
                <span
                  className={`ml-2 rounded-full px-1.5 py-0.5 text-[11px] ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-white/5 text-[#A1A1AA]'
                  }`}
                >
                  {category.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mt-8 rounded-3xl border border-white/8 bg-[#10121A]/85 p-5 sm:p-7"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-white/8 pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-[#F5F5F7]">
                  {activeCategory.label}
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{activeCategory.description}</p>
              </div>
              <span className="self-start rounded-full border border-white/10 bg-[#151823] px-3 py-1 text-xs font-medium text-[#A1A1AA] sm:self-center">
                {activeCategory.items.length} Technologies
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeCategory.items.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  className="group rounded-2xl border border-white/8 bg-[#151823] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/45 hover:shadow-lg hover:shadow-[#8B5CF6]/10"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] text-[#c4b5fd] transition-colors group-hover:border-[#8B5CF6]/50 group-hover:text-white">
                      <SkillIcon iconKey={skill.iconKey} />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        LEVEL_STYLES[skill.level]
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-base font-bold text-[#F5F5F7]">
                    {skill.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {skill.context}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
