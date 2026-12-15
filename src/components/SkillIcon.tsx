import {
  Atom,
  BarChart3,
  Binary,
  Blocks,
  Bot,
  Braces,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Network,
  Palette,
  Server,
  Sparkles,
  Terminal,
  TrendingUp,
  Workflow,
} from 'lucide-react';

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

export function SkillIcon({ iconKey, className = 'h-5 w-5' }: SkillIconProps) {
  switch (iconKey) {
    case 'python':
      return <Terminal className={className} aria-hidden="true" />;
    case 'javascript':
      return <Braces className={className} aria-hidden="true" />;
    case 'cpp':
      return <Binary className={className} aria-hidden="true" />;
    case 'html':
      return <FileCode2 className={className} aria-hidden="true" />;
    case 'css':
      return <Palette className={className} aria-hidden="true" />;
    case 'react':
      return <Atom className={className} aria-hidden="true" />;
    case 'responsive':
      return <Layout className={className} aria-hidden="true" />;
    case 'nodejs':
      return <Server className={className} aria-hidden="true" />;
    case 'express':
      return <Workflow className={className} aria-hidden="true" />;
    case 'api':
      return <Network className={className} aria-hidden="true" />;
    case 'ai':
      return <Bot className={className} aria-hidden="true" />;
    case 'ml':
      return <Cpu className={className} aria-hidden="true" />;
    case 'data':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'algorithm':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'docker':
      return <Container className={className} aria-hidden="true" />;
    case 'aws':
      return <Cloud className={className} aria-hidden="true" />;
    case 'azure':
      return <Globe className={className} aria-hidden="true" />;
    case 'ansible':
      return <Blocks className={className} aria-hidden="true" />;
    case 'dsa':
      return <Database className={className} aria-hidden="true" />;
    case 'swe':
      return <Layers className={className} aria-hidden="true" />;
    case 'quant':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'fullstack':
      return <Code2 className={className} aria-hidden="true" />;
    case 'intelligent':
      return <Sparkles className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
