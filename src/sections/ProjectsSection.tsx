import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  RefreshCw,
} from 'lucide-react';
import {
  GitHubRepoCard,
  PROJECTS,
  ProjectItem,
  VERIFIED_GITHUB_REPOS,
} from '../data/projects';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectVisualHeader } from '../components/ProjectVisualHeader';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterKey = 'all' | 'featured' | 'web-ai' | 'systems-games';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Projects (5)' },
  { key: 'featured', label: 'Featured (TradeLens & EduPilot)' },
  { key: 'web-ai', label: 'AI & Full-Stack Web' },
  { key: 'systems-games', label: 'Database & Game Dev' },
];

const STATUS_STYLES: Record<ProjectItem['statusTone'], string> = {
  wip: 'border-amber-400/35 bg-amber-500/10 text-amber-200',
  built: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200',
  academic: 'border-[#3B82F6]/40 bg-[#3B82F6]/15 text-blue-200',
  experiment: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-violet-200',
};

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [repos, setRepos] = useState<GitHubRepoCard[]>(VERIFIED_GITHUB_REPOS);
  const [githubSource, setGithubSource] = useState<'snapshot' | 'live' | 'loading'>('snapshot');

  const fetchGitHubRepos = async () => {
    setGithubSource('loading');
    try {
      const response = await fetch(
        `https://api.github.com/users/${PORTFOLIO_CONFIG.social.githubUsername}/repos?per_page=100&sort=updated`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!response.ok) throw new Error('GitHub API unavailable');
      const data = (await response.json()) as GitHubRepoCard[];
      if (Array.isArray(data) && data.length > 0) {
        setRepos(data);
        setGithubSource('live');
      } else {
        setRepos(VERIFIED_GITHUB_REPOS);
        setGithubSource('snapshot');
      }
    } catch {
      setRepos(VERIFIED_GITHUB_REPOS);
      setGithubSource('snapshot');
    }
  };

  useEffect(() => {
    fetchGitHubRepos();
  }, []);

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'featured') return project.featured;
    if (filter === 'web-ai')
      return ['tradelens-ai', 'edupilot-ai', 'campuskart'].includes(project.id);
    return ['banking-system', 'game-development'].includes(project.id);
  });

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 bg-[#10121A]/55 border-y border-white/5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Project Showcase"
            title="Selected builds, systems, and experiments."
            subtitle="Click any project card to inspect its architecture, verified features, motivation, and repository availability."
          />

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  aria-pressed={active}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/25'
                      : 'border border-white/10 bg-[#151823] text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F7]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isFeaturedGrid = project.featured && filter === 'all';
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#151823] transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/55 hover:shadow-2xl hover:shadow-[#8B5CF6]/10 ${
                  isFeaturedGrid ? 'md:col-span-1' : ''
                }`}
              >
                {/* Clickable Card Body */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-none"
                >
                  <ProjectVisualHeader project={project} />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#93c5fd]">
                        {project.category}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                          STATUS_STYLES[project.statusTone]
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5F7] transition-colors group-hover:text-[#c4b5fd]">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/8 bg-[#10121A] px-2.5 py-1 text-[11px] font-medium text-[#D4D4D8]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="rounded-lg border border-white/8 bg-[#10121A] px-2.5 py-1 text-[11px] text-[#A1A1AA]">
                          +{project.technologies.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                {/* Card Footer Actions */}
                <div className="flex items-center justify-between gap-3 border-t border-white/8 bg-[#10121A]/60 px-6 py-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F7] transition-colors hover:text-[#c4b5fd]"
                  >
                    Inspect Project Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#151823] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-[#A1A1AA]">Local / Private Build</span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* GitHub & Open Source Showcase */}
        <div className="mt-14 rounded-3xl border border-white/10 bg-[#151823]/90 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/8 pb-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-[#08090D] text-[#F5F5F7]">
                <FolderGit2 className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-xl font-bold text-[#F5F5F7]">
                    GitHub Public Repositories
                  </h3>
                  <span className="rounded-full border border-white/10 bg-[#08090D] px-2.5 py-0.5 text-[11px] font-medium text-[#c4b5fd]">
                    {githubSource === 'live'
                      ? 'Live GitHub API'
                      : githubSource === 'loading'
                      ? 'Syncing...'
                      : 'Verified Snapshot'}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  Public repositories under{' '}
                  <span className="font-mono text-[#E4E4E7]">
                    @{PORTFOLIO_CONFIG.social.githubUsername}
                  </span>{' '}
                  — displayed directly from GitHub without fabricated metrics.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={fetchGitHubRepos}
                disabled={githubSource === 'loading'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#10121A] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/50 disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${githubSource === 'loading' ? 'animate-spin' : ''}`}
                />
                Refresh
              </button>
              <a
                href={PORTFOLIO_CONFIG.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-[#F5F5F7] transition-colors hover:bg-white/15"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                Visit Profile
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/8 bg-[#10121A] p-5 transition-all hover:border-[#3B82F6]/50 hover:bg-[#10121A]/80"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-display text-base font-semibold text-[#F5F5F7] group-hover:text-[#93c5fd]">
                      <Code2 className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                      {repo.name}
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA] line-clamp-3">
                    {repo.description || 'Public repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/6 pt-3 text-[11px] text-[#A1A1AA]">
                  <span>{repo.language || 'Repository'}</span>
                  <span>
                    Updated {new Date(repo.updated_at).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
