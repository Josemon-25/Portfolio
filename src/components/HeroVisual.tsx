import { useState } from 'react';
import { motion } from 'framer-motion';
import { Braces, Cpu, Gamepad2, Layers, LineChart, Sparkles } from 'lucide-react';

interface FocusNode {
  id: string;
  label: string;
  tag: string;
  stack: string;
  snippet: string[];
  accent: string;
}

const FOCUS_NODES: FocusNode[] = [
  {
    id: 'tradelens',
    label: 'TradeLens AI',
    tag: 'WIP • Quant & NSE Analysis',
    stack: 'Python • Data Analysis • Risk Modeling',
    snippet: [
      'const analysis = evaluateSetup({',
      '  market: "NSE",',
      '  riskModel: "stopLoss + targetZones",',
      '  mode: "paper_trading_monitor"',
      '});',
    ],
    accent: 'from-[#8B5CF6] to-[#3B82F6]',
  },
  {
    id: 'edupilot',
    label: 'EduPilot AI',
    tag: 'Full-Stack • Adaptive Learning',
    stack: 'React • Node.js • Express • PDF Grounding',
    snippet: [
      'const loop = adaptiveEngine.run({',
      '  source: "uploaded_lecture.pdf",',
      '  scoring: "deterministic_server",',
      '  tutor: "citation_grounded"',
      '});',
    ],
    accent: 'from-[#3B82F6] to-[#8B5CF6]',
  },
  {
    id: 'chromajump',
    label: 'Chroma Jump',
    tag: 'HTML5 Canvas • 30 Levels',
    stack: 'JavaScript • Delta-Time Physics • Web Audio',
    snippet: [
      'function stepLoop(dt: number) {',
      '  player.applyGravity(dt);',
      '  obstacles.rotateAndCheckMatch();',
      '  audioSynth.triggerPulse();',
      '}',
    ],
    accent: 'from-[#8B5CF6] to-[#60A5FA]',
  },
];

export function HeroVisual() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = FOCUS_NODES[selectedIndex];

  return (
    <div className="relative mx-auto w-full max-w-[490px] select-none">
      {/* Subtle Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#8B5CF6]/20 via-[#3B82F6]/15 to-transparent blur-3xl"
      />

      {/* Main Orbital Frame */}
      <div className="glass-panel accent-gradient-border relative overflow-hidden rounded-3xl p-5 sm:p-6 shadow-2xl shadow-black/50">
        {/* Top Interactive Orbital Composition */}
        <div className="relative flex h-56 sm:h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-[#08090D]/80">
          {/* Concentric Orbital Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            className="absolute h-52 w-52 sm:h-60 sm:w-60 rounded-full border border-dashed border-[#8B5CF6]/25"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="absolute h-36 w-36 sm:h-40 sm:w-40 rounded-full border border-[#3B82F6]/30"
          />
          <div className="absolute h-24 w-24 rounded-full bg-gradient-to-br from-[#8B5CF6]/20 to-[#3B82F6]/20 blur-xl" />

          {/* Central Engineering Monogram Core */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#151823]/95 shadow-lg shadow-[#8B5CF6]/15"
          >
            <span className="font-display text-2xl font-bold tracking-tight gradient-text">
              JJ
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#A1A1AA]">
              BUILD
            </span>
          </motion.div>

          {/* Floating Interactive Orbit Badges */}
          <button
            type="button"
            onClick={() => setSelectedIndex(0)}
            className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
              selectedIndex === 0
                ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/20 text-[#F5F5F7] shadow-sm shadow-[#8B5CF6]/25'
                : 'border-white/10 bg-[#151823]/80 text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F7]'
            }`}
          >
            <LineChart className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            TradeLens AI
          </button>

          <button
            type="button"
            onClick={() => setSelectedIndex(1)}
            className={`absolute right-4 top-5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
              selectedIndex === 1
                ? 'border-[#3B82F6]/70 bg-[#3B82F6]/20 text-[#F5F5F7] shadow-sm shadow-[#3B82F6]/25'
                : 'border-white/10 bg-[#151823]/80 text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F7]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
            EduPilot AI
          </button>

          <button
            type="button"
            onClick={() => setSelectedIndex(2)}
            className={`absolute bottom-4 right-5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
              selectedIndex === 2
                ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/20 text-[#F5F5F7] shadow-sm shadow-[#8B5CF6]/25'
                : 'border-white/10 bg-[#151823]/80 text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F7]'
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5 text-[#c4b5fd]" aria-hidden="true" />
            Chroma Jump
          </button>

          <div className="absolute bottom-4 left-4 hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#10121A]/90 px-2.5 py-1 text-[11px] text-[#A1A1AA]">
            <Cpu className="h-3 w-3 text-[#3B82F6]" aria-hidden="true" />
            <span>VJCET IT • 2024–2028</span>
          </div>
        </div>

        {/* Bottom Interactive Code / Architecture Telemetry Card */}
        <div className="mt-4 rounded-2xl border border-white/8 bg-[#10121A]/95 p-4">
          <div className="flex items-center justify-between gap-2 border-b border-white/8 pb-2.5">
            <div className="flex items-center gap-2">
              <Braces className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#F5F5F7]">{current.label}</span>
            </div>
            <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-[#c4b5fd]">
              {current.tag}
            </span>
          </div>

          <pre className="mt-3 overflow-x-auto font-mono text-[12px] leading-relaxed text-[#D4D4D8]">
            <code>{current.snippet.join('\n')}</code>
          </pre>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-2.5 text-[11px] text-[#A1A1AA]">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              {current.stack}
            </span>
            <span className="text-[#8B5CF6]">Click nodes above to inspect</span>
          </div>
        </div>
      </div>
    </div>
  );
}
