'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, CircleDot, FolderOpen, Repeat2, Search, Wrench, X } from 'lucide-react';
import type { WorkspaceView } from '@/lib/spasht/navigation';
import ui from './WorkspaceNavigation.module.css';

type Project = { id: string; title: string; context: string | null };
export function WorkspaceNavigation({ active, contextLabel, selectedId, projects, openSteps, onNavigate, onProject, onTools, toolsRef, toolsExpanded, toolsActive, account, expanded, setExpanded }: {
  expanded: boolean; setExpanded: (expanded: boolean) => void;
  active: WorkspaceView | 'start'; contextLabel: string; selectedId?: string; projects: Project[]; openSteps: number;
  onNavigate: (view: WorkspaceView) => void; onProject: (id: string) => void; onTools: () => void;
  toolsRef: RefObject<HTMLButtonElement | null>; toolsExpanded: boolean; toolsActive: boolean; account: ReactNode;
}) {
  const [query, setQuery] = useState('');
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const signedIn = active !== 'start';
  const matching = projects.filter(project => `${project.title} ${project.context ?? ''}`.toLowerCase().includes(query.trim().toLowerCase()));
  const close = () => { setExpanded(false); trigger.current?.focus(); };
  const go = (action: () => void) => {
    setExpanded(false);
    root.current?.querySelectorAll('details[open]').forEach(details => details.removeAttribute('open'));
    action();
    requestAnimationFrame(() => document.querySelector<HTMLElement>('.spasht-stage')?.focus({ preventScroll: true }));
  };
  useEffect(() => {
    if (expanded) search.current?.focus();
  }, [expanded]);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setExpanded(false); };
    const pop = () => setExpanded(false);
    document.addEventListener('pointerdown', dismiss);
    window.addEventListener('popstate', pop);
    return () => { document.removeEventListener('pointerdown', dismiss); window.removeEventListener('popstate', pop); };
  }, [setExpanded]);

  return <header ref={root} className={ui.navigation} aria-label="Spasht navigation" data-expanded={expanded} onKeyDown={event => {
    if (event.key === 'Escape' && expanded) { event.preventDefault(); event.stopPropagation(); close(); }
  }}>
    <div className={ui.bar}>
      <button className={ui.brand} aria-label="Open Spasht home" onClick={() => go(() => onNavigate('home'))}><Image src="/assets/brand/spasht-mark-gold.png" alt="" width={30} height={30} priority /><span>Spasht</span></button>
      {signedIn ? <>
        <button ref={trigger} className={ui.context} aria-label="Switch workspace" aria-expanded={expanded} aria-controls="workspace-switcher" onClick={() => {
          root.current?.querySelectorAll('details[open]').forEach(details => details.removeAttribute('open'));
          if (expanded) close(); else setExpanded(true);
        }}><span className={ui.contextDot} /><span><small>Working in</small><strong>{contextLabel}</strong></span><ChevronDown size={16} aria-hidden="true" /></button>
        <div className={ui.destinations}><nav aria-label="Spasht sections">
          <button aria-label="Home" aria-pressed={active === 'home'} onClick={() => go(() => onNavigate('home'))}><CircleDot size={16} aria-hidden="true" /><span>Home</span></button>
          <button aria-label="Projects" aria-pressed={active === 'projects'} onClick={() => go(() => onNavigate('projects'))}><FolderOpen size={16} aria-hidden="true" /><span>Projects</span></button>
        </nav><button ref={toolsRef} className={ui.tools} aria-label="Tools" aria-pressed={toolsActive} aria-expanded={toolsExpanded} aria-controls={toolsActive ? 'workspace-tools' : undefined} onClick={() => { setExpanded(false); onTools(); }}><Wrench size={16} aria-hidden="true" /><span>Tools</span></button></div>
        <div className={ui.account} onClickCapture={() => setExpanded(false)}>{account}</div>
      </> : <span className={ui.tagline}>A little clarity. A useful next move.</span>}
    </div>
    {signedIn && expanded && <section id="workspace-switcher" className={ui.expansion} aria-label="Switch workspace">
      <div className={ui.expansionTop}><div><span className={ui.eyebrow}>Keep your thread</span><h2>Where would you like to work?</h2></div><button className={ui.close} aria-label="Close workspace switcher" onClick={close}><X size={19} aria-hidden="true" /></button></div>
      <div className={ui.switcherBody}>
        <div className={ui.projectPicker}>
          <label className={ui.search}><Search size={18} aria-hidden="true" /><input ref={search} aria-label="Find a project" placeholder="Find a project…" value={query} onChange={event => setQuery(event.target.value)} />{query && <button aria-label="Clear project search" onClick={() => { setQuery(''); search.current?.focus(); }}><X size={16} aria-hidden="true" /></button>}</label>
          <div className={ui.projectList}>
            {matching.slice(0, 6).map(project => <button key={project.id} aria-current={selectedId === project.id ? 'true' : undefined} onClick={() => go(() => onProject(project.id))}><FolderOpen size={18} aria-hidden="true" /><span><strong>{project.title}</strong><small>{project.context || 'Open this project’s conversation and next steps'}</small></span><ArrowRight size={16} aria-hidden="true" /></button>)}
            {!matching.length && <p className={ui.empty}>{projects.length ? 'No projects match this search. Try another phrase or clear the search.' : 'Your saved projects will appear here. Start an idea from Home.'}</p>}
          </div>
          <button className={ui.browse} onClick={() => go(() => onNavigate(projects.length ? 'projects' : 'home'))}>{projects.length ? `Browse all ${projects.length} projects` : 'Start an idea'}<ArrowRight size={15} aria-hidden="true" /></button>
        </div>
        <div className={ui.shortcuts}><span className={ui.eyebrow}>Or change your focus</span>
          <button onClick={() => go(() => onNavigate('tasks'))}><CheckCircle2 size={20} aria-hidden="true" /><span><strong>Choose a next step</strong><small>{openSteps ? `${openSteps} open across your projects` : 'See what you can move forward'}</small></span><ArrowRight size={16} aria-hidden="true" /></button>
          <button onClick={() => go(() => onNavigate('loops'))}><Repeat2 size={20} aria-hidden="true" /><span><strong>Review your progress</strong><small>Pause, reflect, and find the next move</small></span><ArrowRight size={16} aria-hidden="true" /></button>
          <p>Switch projects without losing unsaved project details. Save them in Details before leaving or refreshing Spasht.</p>
        </div>
      </div>
    </section>}
  </header>;
}
