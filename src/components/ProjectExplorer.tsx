import React, { useState } from 'react';
import { ArrowUpRight, Folder, Layers, Terminal, Wrench } from 'lucide-react';
import { PROJECTS, type ProjectItem, type WindowId } from '../data/portfolioData';

interface ProjectExplorerProps {
  onOpenWindow: (id: WindowId) => void;
}

const CATEGORIES: Array<'ALL' | ProjectItem['category']> = [
  'ALL',
  'FULL-STACK',
  'AI / AUTOMATION',
  'WEB3',
];

/** Color-coded retro wireframe preview banner for each featured project */
const ProjectPreviewBanner: React.FC<{ project: ProjectItem }> = ({ project }) => {
  switch (project.id) {
    case 'devsummit-2026':
      return (
        <div className="relative h-[86px] shrink-0 w-full bg-[#E04F26] border-b-[1.5px] border-line overflow-hidden flex items-center justify-between px-3.5">
          {/* Retro 80s perspective grid floor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />
          <div className="relative z-10 flex flex-col justify-between h-full py-2 font-mono text-white">
            <span className="text-[9.5px] font-bold px-1.5 py-0.5 bg-[#1A1A1A] text-[#F7F6F2] border border-white/60 w-fit tracking-wider">
              24H HACKATHON // 2026
            </span>
            <span className="text-[12px] font-bold tracking-[0.14em] uppercase drop-shadow-[1.5px_1.5px_0px_#1A1A1A]">
              HACK UPSIDE DOWN
            </span>
          </div>
          {/* Inverted retro emblem wireframe */}
          <svg
            viewBox="0 0 116 58"
            className="relative z-10 w-[112px] h-[56px] shrink-0"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect x="4" y="6" width="108" height="46" fill="#1A1A1A" stroke="#F7F6F2" strokeWidth="1.5" />
            <line x1="4" y1="29" x2="112" y2="29" stroke="#E04F26" strokeWidth="2" />
            <rect x="14" y="13" width="44" height="4" fill="#E04F26" />
            <rect x="14" y="20" width="28" height="3" fill="#F7F6F2" />
            <rect x="14" y="36" width="28" height="3" fill="#F7F6F2" />
            <rect x="14" y="42" width="44" height="4" fill="#F0B44A" />
            <rect x="74" y="12" width="28" height="12" fill="#E04F26" stroke="#F7F6F2" strokeWidth="1" />
            <rect x="74" y="34" width="28" height="12" fill="#38C963" stroke="#1A1A1A" strokeWidth="1" />
          </svg>
        </div>
      );

    case 'dsvisualizer':
      return (
        <div className="relative h-[78px] shrink-0 w-full bg-[#1A4BD6] border-b-[1.5px] border-line overflow-hidden flex items-center justify-between px-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          />
          <div className="relative z-10 flex flex-col justify-between h-full py-2 font-mono text-white">
            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-black/25 border border-white/40 w-fit">
              SPA // ALGO
            </span>
            <span className="text-[10px] font-semibold tracking-wider opacity-95">
              O(n log n)
            </span>
          </div>
          {/* Crisp sorting bars wireframe */}
          <svg
            viewBox="0 0 110 56"
            className="relative z-10 w-[108px] h-[54px]"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect x="6" y="34" width="12" height="18" fill="#F7F6F2" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="24" y="16" width="12" height="36" fill="#F0B44A" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="42" y="26" width="12" height="26" fill="#F7F6F2" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="60" y="6" width="12" height="46" fill="#38C963" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="78" y="22" width="12" height="30" fill="#F7F6F2" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="96" y="12" width="10" height="40" fill="#E04F26" stroke="#1A1A1A" strokeWidth="1.5" />
            <line x1="2" y1="53" x2="108" y2="53" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case 'n8n-incident-triage':
      return (
        <div className="relative h-[78px] shrink-0 w-full bg-[#E04F26] border-b-[1.5px] border-line overflow-hidden flex items-center justify-between px-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-45deg, #fff 0px, #fff 1px, transparent 1px, transparent 10px)',
            }}
          />
          <div className="relative z-10 flex flex-col justify-between h-full py-2 font-mono text-white">
            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-black/25 border border-white/40 w-fit">
              WORKFLOW // AI
            </span>
            <span className="text-[10px] font-semibold tracking-wider opacity-95">
              WEBHOOK → DB
            </span>
          </div>
          {/* Pipeline nodes wireframe */}
          <svg
            viewBox="0 0 118 52"
            className="relative z-10 w-[114px] h-[52px]"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <line x1="26" y1="26" x2="46" y2="26" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="72" y1="26" x2="90" y2="26" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="4" y="16" width="22" height="20" fill="#F7F6F2" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="8" y="23" width="14" height="2" fill="#E04F26" />
            <rect x="8" y="27" width="10" height="2" fill="#1A1A1A" />
            <rect x="46" y="12" width="26" height="28" fill="#1A1A1A" stroke="#F7F6F2" strokeWidth="1.5" />
            <rect x="52" y="20" width="14" height="3" fill="#38C963" />
            <rect x="52" y="26" width="14" height="3" fill="#F0B44A" />
            <rect x="52" y="32" width="9" height="2" fill="#F7F6F2" />
            <rect x="90" y="16" width="24" height="20" fill="#F7F6F2" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="94" y="20" width="16" height="4" fill="#1A4BD6" />
            <rect x="94" y="26" width="16" height="3" fill="#1A1A1A" />
            <rect x="94" y="31" width="10" height="2" fill="#1A1A1A" />
          </svg>
        </div>
      );

    case 'genai-telegram-bot':
      return (
        <div className="relative h-[78px] shrink-0 w-full bg-[#1E8E3E] border-b-[1.5px] border-line overflow-hidden flex items-center justify-between px-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
              backgroundSize: '10px 10px',
            }}
          />
          <div className="relative z-10 flex flex-col justify-between h-full py-2 font-mono text-white">
            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-black/25 border border-white/40 w-fit">
              LIVE // RENDER
            </span>
            <span className="text-[10px] font-semibold tracking-wider opacity-95">
              200 OK HOOK
            </span>
          </div>
          {/* Chat / bot wireframe */}
          <svg
            viewBox="0 0 112 52"
            className="relative z-10 w-[108px] h-[52px]"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect x="6" y="6" width="60" height="18" fill="#F7F6F2" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="12" y="12" width="38" height="2.5" fill="#1A1A1A" />
            <rect x="12" y="17" width="24" height="2.5" fill="#1E8E3E" />
            <rect x="44" y="28" width="62" height="18" fill="#1A1A1A" stroke="#F7F6F2" strokeWidth="1.5" />
            <rect x="50" y="34" width="46" height="2.5" fill="#38C963" />
            <rect x="50" y="39" width="28" height="2.5" fill="#F7F6F2" />
            <rect x="82" y="9" width="10" height="10" fill="#F0B44A" stroke="#1A1A1A" strokeWidth="1.5" />
          </svg>
        </div>
      );

    default:
      return (
        <div className="relative h-[78px] shrink-0 w-full bg-[#24231F] border-b-[1.5px] border-line overflow-hidden flex items-center justify-between px-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, #F0B44A 1px, transparent 1px), linear-gradient(to bottom, #F0B44A 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />
          <div className="relative z-10 flex flex-col justify-between h-full py-2 font-mono text-white">
            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-[#F0B44A] text-[#1A1A1A] border border-[#1A1A1A] w-fit">
              WEB3 // SOLIDITY
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-[#F0B44A]">
              0x7F…9A2C
            </span>
          </div>
          {/* Hash chain wireframe */}
          <svg
            viewBox="0 0 112 52"
            className="relative z-10 w-[108px] h-[52px]"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <line x1="30" y1="26" x2="44" y2="26" stroke="#F0B44A" strokeWidth="2.5" />
            <line x1="68" y1="26" x2="82" y2="26" stroke="#F0B44A" strokeWidth="2.5" />
            <rect x="6" y="14" width="24" height="24" fill="#F7F6F2" stroke="#F0B44A" strokeWidth="1.5" />
            <rect x="11" y="20" width="14" height="3" fill="#1A1A1A" />
            <rect x="11" y="26" width="10" height="3" fill="#1A4BD6" />
            <rect x="44" y="14" width="24" height="24" fill="#F0B44A" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="49" y="20" width="14" height="3" fill="#1A1A1A" />
            <rect x="49" y="26" width="14" height="3" fill="#1A1A1A" />
            <rect x="82" y="14" width="24" height="24" fill="#38C963" stroke="#1A1A1A" strokeWidth="1.5" />
            <rect x="89" y="23" width="4" height="4" fill="#1A1A1A" />
            <rect x="93" y="27" width="4" height="4" fill="#1A1A1A" />
            <rect x="97" y="19" width="4" height="8" fill="#1A1A1A" />
          </svg>
        </div>
      );
  }
};

export const ProjectExplorer: React.FC<ProjectExplorerProps> = ({ onOpenWindow }) => {
  const [filter, setFilter] = useState<'ALL' | ProjectItem['category']>('ALL');

  const visibleProjects =
    filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="flex flex-col h-full bg-surface">
      {/* Explorer Path Bar */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b-[1.5px] border-line bg-surface-alt font-mono text-[11.5px]">
        <div className="flex items-center gap-1.5 text-ink font-semibold">
          <Folder className="w-3.5 h-3.5 text-vermilion" />
          <span>/MAYANK_OS/PROJECTS</span>
          <span className="text-muted font-normal">({visibleProjects.length} items)</span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`os-bevel px-1.5 py-0.5 border text-[10.5px] ${filter === cat
                ? 'bg-ink text-surface border-line font-bold'
                : 'bg-surface text-muted border-line hover:text-ink'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Folder Grid — auto-rows-max prevents flex/grid compression so cards always scroll at full height */}
      <div className="p-3 sm:p-3.5 grid grid-cols-1 sm:grid-cols-2 auto-rows-max content-start gap-3.5 overflow-y-auto overflow-x-hidden flex-1 min-h-0 mobile-scroll">
        {visibleProjects.map((project, idx) => {
          const spanFull = filter === 'ALL' && idx === 0 && visibleProjects.length % 2 === 1;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenWindow(`project:${project.id}`)}
              className={`os-bevel group text-left flex flex-col w-full bg-surface border-[1.5px] border-line overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                spanFull ? 'sm:col-span-2' : ''
              }`}
            >
            {/* Color-coded mini wireframe banner */}
            <ProjectPreviewBanner project={project} />

            <div className="p-3 flex flex-col flex-1 justify-between w-full">
              <div>
                <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-line-subtle font-mono text-[10.5px]">
                  <span className="text-muted font-bold">
                    0{idx + 1} // {project.fileName}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 border text-[9.5px] font-bold shrink-0 ${project.status.includes('LIVE') || project.status === 'DEPLOYED'
                      ? 'border-acid text-acid'
                      : 'border-line-subtle text-muted bg-surface-alt'
                      }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="font-sans font-bold text-[16px] leading-snug text-ink group-hover:text-cobalt transition-colors duration-150">
                  {project.title}
                </h3>

                {project.subtitle && (
                  <p className="mt-0.5 font-mono text-[10.5px] font-bold text-vermilion">
                    {project.subtitle}
                  </p>
                )}

                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  {project.shortDesc}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-line-subtle space-y-2">
                <div className="flex flex-wrap gap-1">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-1.5 py-0.5 bg-surface-alt border border-line-subtle text-ink font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="font-mono text-[10px] px-1 py-0.5 text-muted">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between font-mono text-[11px] text-cobalt font-bold">
                  <span>[ INSPECT SPEC ]</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </div>
          </button>
          );
        })}
      </div>

      {/* Footer status */}
      <div className="px-3 py-1.5 border-t-[1.5px] border-line bg-surface-alt font-mono text-[10.5px] sm:text-[11px] text-muted flex items-center justify-between gap-2 shrink-0">
        <span className="hidden sm:inline">CLICK ANY ITEM TO OPEN INSPECTION WINDOW</span>
        <span className="sm:hidden">TAP A CARD TO INSPECT</span>
        <span className="shrink-0">SORT: FEATURED</span>
      </div>
    </div>
  );
};

export const ProjectDetailView: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [tab, setTab] = useState<'overview' | 'architecture'>('overview');
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(0);

  const nodes = project.architectureNodes;
  const activeNode = nodes[selectedNodeIdx] ?? nodes[0];

  return (
    <div className="flex flex-col h-full bg-surface">
      {/* Inspection banner */}
      <ProjectPreviewBanner project={project} />

      <div className="p-4 pb-3 border-b-[1.5px] border-line bg-surface-alt">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted mb-1.5">
          <span className="px-1.5 py-0.5 border border-line bg-surface text-ink font-bold">
            {project.category}
          </span>
          <span>FILE: {project.fileName}</span>
          <span>•</span>
          <span>{project.year}</span>
          <span className="ml-auto px-1.5 py-0.5 border border-acid text-acid font-bold">
            {project.status}
          </span>
        </div>

        <h3 className="font-sans font-bold text-[22px] leading-tight text-ink">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1 font-mono text-[12px] font-bold text-vermilion">
            {project.subtitle}
          </p>
        )}

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 mt-3 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setTab('overview')}
            className={`os-bevel px-2.5 py-1 border border-line font-bold ${
              tab === 'overview'
                ? 'bg-ink text-surface'
                : 'bg-surface text-ink hover:bg-surface-alt'
            }`}
          >
            [ OVERVIEW ]
          </button>
          <button
            type="button"
            onClick={() => setTab('architecture')}
            className={`os-bevel px-2.5 py-1 border border-line font-bold ${
              tab === 'architecture'
                ? 'bg-cobalt text-white border-line'
                : 'bg-surface text-ink hover:bg-surface-alt'
            }`}
          >
            [ ARCHITECTURE / PREVIEW ]
          </button>
        </div>
      </div>

      {/* Tab Body */}
      <div className="p-4 space-y-4 overflow-y-auto overflow-x-hidden flex-1 min-h-0 mobile-scroll">
        {tab === 'overview' ? (
          <>
            <p className="text-[14.5px] text-ink/90 leading-relaxed">
              {project.shortDesc}
            </p>

            <div>
              <div className="flex items-center gap-1.5 font-mono text-[11.5px] font-bold uppercase text-ink mb-2">
                <Layers className="w-3.5 h-3.5 text-cobalt" />
                <span>Architecture &amp; Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11.5px] px-2 py-0.5 border border-line bg-surface-alt text-ink font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-[14px] leading-relaxed text-ink/90">
                {project.architecture}
              </p>
            </div>

            <div className="p-3 border border-line bg-surface-alt/60">
              <div className="flex items-center gap-1.5 font-mono text-[11.5px] font-bold uppercase text-ink mb-1.5">
                <Terminal className="w-3.5 h-3.5 text-vermilion" />
                <span>Problem Solved</span>
              </div>
              <p className="text-[14px] leading-relaxed text-ink/90">
                {project.problemSolved}
              </p>
            </div>

            <div className="p-3 border-[1.5px] border-line bg-surface">
              <div className="flex items-center gap-1.5 font-mono text-[11.5px] font-bold uppercase text-cobalt mb-1.5">
                <Wrench className="w-3.5 h-3.5" />
                <span>Key Technical Flex</span>
              </div>
              <p className="text-[14px] leading-relaxed text-ink">
                {project.technicalFlex}
              </p>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
              <span className="font-bold text-ink uppercase">
                INTERACTIVE NODE FLOW ({nodes.length} STEPS)
              </span>
              <span>CLICK A NODE TO INSPECT</span>
            </div>

            {/* Interactive SVG/HTML node flow diagram */}
            <div className="p-3.5 border-[1.5px] border-line bg-surface-alt">
              <div className="flex flex-wrap items-center gap-2 font-mono">
                {nodes.map((node, idx) => {
                  const selected = idx === selectedNodeIdx;
                  return (
                    <React.Fragment key={node.title}>
                      <button
                        type="button"
                        onClick={() => setSelectedNodeIdx(idx)}
                        className={`os-bevel text-left px-2.5 py-2 border-[1.5px] transition-colors duration-150 ${
                          selected
                            ? 'bg-cobalt text-white border-line'
                            : 'bg-surface text-ink border-line hover:bg-white'
                        }`}
                      >
                        <div
                          className={`text-[9.5px] font-bold tracking-wider ${
                            selected ? 'text-white/80' : 'text-vermilion'
                          }`}
                        >
                          0{idx + 1} // {node.role}
                        </div>
                        <div className="text-[11.5px] font-bold mt-0.5 leading-tight">
                          {node.title}
                        </div>
                      </button>

                      {idx < nodes.length - 1 && (
                        <span
                          className="font-mono text-[14px] font-bold text-vermilion select-none"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Selected Node Technical Tooltip / Inspector */}
            {activeNode && (
              <div className="p-3.5 border-[1.5px] border-line bg-surface shadow-os-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-line-subtle font-mono text-[11px]">
                  <span className="font-bold text-cobalt">
                    STEP 0{selectedNodeIdx + 1}: {activeNode.title}
                  </span>
                  <span className="px-1.5 py-0.5 border border-line-subtle bg-surface-alt text-[10px] font-bold text-muted">
                    {activeNode.role}
                  </span>
                </div>
                <p className="text-[13.5px] leading-relaxed text-ink">
                  {activeNode.detail}
                </p>
              </div>
            )}

            {/* Compact Preview / Source Strip */}
            <div className="p-3 border border-line bg-surface-alt flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <div>
                <div className="font-bold text-ink">DEPLOYMENT / PREVIEW</div>
                <div className="text-muted text-[10.5px]">
                  {project.liveNote ?? 'Source code & architecture reference'}
                </div>
              </div>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="os-bevel inline-flex items-center gap-1.5 px-2.5 py-1 border border-line bg-surface hover:bg-ink hover:text-surface text-ink font-bold text-[10.5px]"
              >
                <span>Open {project.repoLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-t-[1.5px] border-line bg-surface-alt shrink-0">
        <span className="font-mono text-[10.5px] text-muted">
          {project.liveNote ?? 'Source repository reference'}
        </span>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="os-bevel inline-flex items-center gap-1.5 px-3 py-1 border border-line bg-ink text-surface hover:bg-cobalt hover:border-cobalt font-mono text-[11.5px] font-semibold"
        >
          <span>{project.repoLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
