import { BookOpen, Database, Gamepad2, LineChart, ShoppingBag } from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectVisualHeaderProps {
  project: ProjectItem;
}

export function ProjectVisualHeader({ project }: ProjectVisualHeaderProps) {
  if (project.image) {
    return (
      <div className="relative h-48 w-full overflow-hidden border-b border-white/8 bg-[#F8FAFC]">
        <img
          src={project.image.src}
          alt={project.image.alt}
          loading="lazy"
          className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151823] via-transparent to-transparent opacity-60" />
        <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-[#08090D]/85 px-2.5 py-1 text-[11px] font-medium text-[#E4E4E7] backdrop-blur-sm">
          ER Schema Diagram
        </span>
      </div>
    );
  }

  const getVisualContent = () => {
    switch (project.id) {
      case 'tradelens-ai':
        return {
          icon: <LineChart className="h-6 w-6 text-[#c4b5fd]" aria-hidden="true" />,
          label: 'NSE Market & Risk-Reward Pipeline',
          bars: [38, 52, 46, 68, 62, 79, 74, 88],
          accent: 'from-[#8B5CF6]/25 via-[#3B82F6]/10 to-[#10121A]',
        };
      case 'edupilot-ai':
        return {
          icon: <BookOpen className="h-6 w-6 text-[#93c5fd]" aria-hidden="true" />,
          label: 'PDF Ingestion → Diagnostic Quiz → Adaptive Plan',
          bars: [45, 58, 64, 72, 78, 85],
          accent: 'from-[#3B82F6]/25 via-[#8B5CF6]/10 to-[#10121A]',
        };
      case 'campuskart':
        return {
          icon: <ShoppingBag className="h-6 w-6 text-[#c4b5fd]" aria-hidden="true" />,
          label: 'MERN Campus Marketplace • JWT + Cloudinary',
          bars: [50, 70, 55, 80, 65],
          accent: 'from-[#8B5CF6]/20 via-[#151823] to-[#10121A]',
        };
      case 'game-development':
        return {
          icon: <Gamepad2 className="h-6 w-6 text-[#93c5fd]" aria-hidden="true" />,
          label: 'HTML5 Canvas 1280×720 • 30 Levels',
          bars: [30, 65, 45, 85, 55, 90],
          accent: 'from-[#3B82F6]/20 via-[#8B5CF6]/15 to-[#10121A]',
        };
      default:
        return {
          icon: <Database className="h-6 w-6 text-[#c4b5fd]" aria-hidden="true" />,
          label: project.subtitle,
          bars: [40, 60, 50, 75],
          accent: 'from-[#8B5CF6]/20 to-[#10121A]',
        };
    }
  };

  const visual = getVisualContent();

  return (
    <div
      className={`relative flex h-48 w-full flex-col justify-between overflow-hidden border-b border-white/8 bg-gradient-to-br ${visual.accent} p-5`}
    >
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative z-10 flex items-center justify-between">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-[#08090D]/80 shadow-inner">
          {visual.icon}
        </div>
        <span className="font-mono text-xs font-semibold text-[#A1A1AA]">
          #{project.number}
        </span>
      </div>

      {/* Abstract Architectural / Signal Motif */}
      <div className="relative z-10 flex items-end gap-2 pt-3">
        <div className="flex h-14 flex-1 items-end gap-1.5">
          {visual.bars.map((height, idx) => (
            <div
              key={idx}
              style={{ height: `${height}%` }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-[#8B5CF6]/40 to-[#3B82F6]/70 transition-all duration-300 group-hover:from-[#8B5CF6]/70 group-hover:to-[#60A5FA]"
            />
          ))}
        </div>
      </div>

      <p className="relative z-10 truncate text-[11px] font-medium tracking-wide text-[#D4D4D8]">
        {visual.label}
      </p>
    </div>
  );
}
