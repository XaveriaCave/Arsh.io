import { useState } from 'react';
import { ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { PRODUCTS, ProductId } from '../data/arshData';

interface EcosystemWorkbenchProps {
  onBookProduct: (productName: string) => void;
}

const DEPARTMENTS = [
  {
    id: 'executive',
    name: 'Global Executive Suite (HQ-301)',
    agents: [
      { role: 'Strategy & Operations Lead', model: '3D Spatial Seat · Floor 03', mode: 'Live Routing' },
      { role: 'Accounting & PDF Invoicing Agent', model: 'Ledger-Synced', mode: 'Approval-Gated' },
    ],
    routingRule: '2D CAD polygon boundaries and 3D furniture layout synced with office agent permissions.',
  },
  {
    id: 'engineering',
    name: 'Engineering Campus Suite',
    agents: [
      { role: 'PR Review & Security Gate', model: 'Policy-Bound', mode: 'Auto-Triage' },
      { role: 'Release & Rollback Coordinator', model: 'Approval-Gated', mode: 'Human Sign-off' },
    ],
    routingRule: 'Blocks deployment if regression suite < 98% or schema diff is unapproved.',
  },
  {
    id: 'operations',
    name: 'Operations & Finance',
    agents: [
      { role: 'Vendor Invoice Reconciler', model: 'Ledger-Synced', mode: 'Batch Daily' },
      { role: 'Onboarding Access Provisioner', model: 'RBAC-Strict', mode: 'Human Sign-off' },
    ],
    routingRule: 'Routes variances over $500 directly to Controller approval queue.',
  },
];

const QUEST_MODULES = [
  { id: 'q1', title: 'Systems & Mental Models', quests: '6 Quests', mastery: 100 },
  { id: 'q2', title: 'Applied Probability & Logic', quests: '8 Quests', mastery: 75 },
  { id: 'q3', title: 'Interactive Architecture Lab', quests: '5 Quests', mastery: 40 },
];

const SCENARIO_PATHS = [
  {
    id: 'path-01',
    code: 'Path 01',
    title: 'Upskill & Career Switch',
    risk: 'Medium Risk',
    upside: 'Extreme (5-Yr)',
    timeline: '8–14 Months',
    confidence: '74%',
    phases: [
      { span: 'Months 1–12', detail: 'Target market-disrupting skills, complete structured builds, and open tactical networks.' },
      { span: 'Year 1–2 · Transition', detail: 'Enter high-growth engineering roles with a 30–60% step-up from baseline compensation.' },
      { span: 'Year 3–4 · Compounding', detail: 'Leadership pathways open and capital accumulation compounds into index leverage.' },
    ],
  },
  {
    id: 'path-02',
    code: 'Path 02',
    title: 'Launch Own Venture',
    risk: 'High Risk',
    upside: 'Uncapped (5-Yr)',
    timeline: '12–24 Months',
    confidence: '62%',
    phases: [
      { span: 'Months 1–6', detail: 'Ship MVP within a 45-day sprint window and validate early paid customer retention.' },
      { span: 'Year 1–2 · Distribution', detail: 'Iterate on unit economics, automate onboarding, and harden recurring infrastructure.' },
      { span: 'Year 3–4 · Scale', detail: 'Expand product suite under parent group leverage with compounding recurring margin.' },
    ],
  },
  {
    id: 'path-03',
    code: 'Path 03',
    title: 'Relocate / New Market',
    risk: 'Medium Risk',
    upside: 'High (5-Yr)',
    timeline: '6–10 Months',
    confidence: '78%',
    phases: [
      { span: 'Months 1–4', detail: 'Benchmark target market demand, visa or remote compliance, and cost-of-living runway.' },
      { span: 'Year 1–2 · Anchoring', detail: 'Establish local network parity and higher currency purchasing power.' },
      { span: 'Year 3–4 · Stability', detail: 'Lock in long-term residency flexibility and diversified asset allocation.' },
    ],
  },
];

const WORKSTATION_PROJECTS = [
  {
    id: 'ws-1',
    title: 'CodeLearn: Interactive Coding Education',
    status: 'Open · Looking for Contributors',
    tags: 'Analytics · Cybersecurity · Mobile',
    members: '2 Members · 6 Supporters',
    summary: 'Gamified platform for learning programming with built-in challenges and peer collaboration.',
  },
  {
    id: 'ws-2',
    title: 'GridPulse: Micro-Grid Load Balancer',
    status: 'Active Sprint · Recruiting Backend',
    tags: 'Django · DRF · PostgreSQL',
    members: '4 Members · 14 Supporters',
    summary: 'Telemetry ingestion and predictive balancing dashboard for distributed energy nodes.',
  },
];

export function EcosystemWorkbench({ onBookProduct }: EcosystemWorkbenchProps) {
  const [activeId, setActiveId] = useState<ProductId>('office-studio');
  const [selectedDept, setSelectedDept] = useState<string>('executive');
  const [completedQuests, setCompletedQuests] = useState<Record<string, boolean>>({
    q1: true,
    q2: false,
    q3: false,
  });
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('path-01');
  const [joinedProjects, setJoinedProjects] = useState<Record<string, boolean>>({});

  const activeProduct = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];
  const currentDept = DEPARTMENTS.find((d) => d.id === selectedDept) ?? DEPARTMENTS[0];
  const currentScenario =
    SCENARIO_PATHS.find((s) => s.id === selectedScenarioId) ?? SCENARIO_PATHS[0];

  const toggleQuest = (id: string) => {
    setCompletedQuests((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleJoinProject = (id: string) => {
    setJoinedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mt-14 border border-zinc-800/90 rounded-2xl bg-[#111114] overflow-hidden">
      {/* Interactive Product Switcher Toolbar */}
      <div className="border-b border-zinc-800/80 px-5 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-zinc-400">
            Interactive Ecosystem Preview
          </p>
          <p className="text-sm text-zinc-200 mt-0.5">
            Inspect how each Arsh.io product structures its core workflow.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Arsh.io products preview switcher"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-950/90 border border-zinc-800/80 rounded-xl"
        >
          {PRODUCTS.map((product) => {
            const isActive = product.id === activeId;
            return (
              <button
                key={product.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(product.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? 'bg-emerald-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                }`}
              >
                {product.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Workbench Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Product Brief */}
        <div className="lg:col-span-5 p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-zinc-800/80 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <span className="font-mono tabular-nums text-zinc-300">{activeProduct.index}</span>
              <span aria-hidden="true">·</span>
              <span>{activeProduct.category}</span>
            </div>

            <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-50">
              {activeProduct.name}
            </h3>

            <p className="text-sm leading-relaxed text-zinc-300">
              {activeProduct.architectureSummary}
            </p>

            <div className="pt-2 space-y-2.5">
              {activeProduct.capabilities.map((cap) => (
                <div key={cap} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-zinc-500">Deployment</p>
              <p className="text-xs font-medium text-zinc-300 mt-0.5">
                {activeProduct.deploymentModel}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              {activeProduct.liveUrl && (
                <a
                  href={activeProduct.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onBookProduct(activeProduct.name)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Domain-Native Interactive Product Canvas */}
        <div className="lg:col-span-7 p-6 lg:p-8 bg-[#0C0C0F]">
          {activeId === 'office-studio' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-sm font-semibold text-zinc-100">
                    Company Spatial Hierarchy &amp; Agent Routing
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Inspect suite-level AI agents and CAD/3D spatial boundaries across a company entity.
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800">
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => setSelectedDept(dept.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedDept === dept.id
                          ? 'bg-zinc-800 text-white'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {dept.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border border-zinc-800/90 rounded-xl overflow-hidden bg-[#111114]">
                <div className="px-4 py-3 border-b border-zinc-800/80 flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-200">{currentDept.name}</span>
                  <span className="text-zinc-400 font-mono tabular-nums">
                    {currentDept.agents.length} Configured Agents
                  </span>
                </div>
                <div className="divide-y divide-zinc-800/70">
                  {currentDept.agents.map((agent) => (
                    <div
                      key={agent.role}
                      className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-medium text-zinc-100">{agent.role}</p>
                        <p className="text-xs text-zinc-400 mt-0.5">{agent.model}</p>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-emerald-400">
                        {agent.mode}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 bg-zinc-950/70 border-t border-zinc-800/80 text-xs text-zinc-400">
                  Spatial Policy: <span className="text-zinc-200">{currentDept.routingRule}</span>
                </div>
              </div>
            </div>
          )}

          {activeId === 'curiosity-box' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-sm font-semibold text-zinc-100">
                    Active Mastery Track
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Click any module below to simulate quest completion and mastery progress.
                  </p>
                </div>
                <span className="text-xs font-mono tabular-nums text-zinc-300">
                  {Object.values(completedQuests).filter(Boolean).length} / 3 Modules Verified
                </span>
              </div>

              <div className="space-y-3">
                {QUEST_MODULES.map((mod) => {
                  const done = completedQuests[mod.id];
                  const pct = done ? 100 : mod.mastery;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleQuest(mod.id)}
                      className="w-full text-left p-4 rounded-xl border border-zinc-800/90 bg-[#111114] hover:border-zinc-700 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-5 h-5 rounded flex items-center justify-center border text-xs transition-colors ${
                              done
                                ? 'bg-emerald-600 border-emerald-500 text-white'
                                : 'border-zinc-700 text-transparent'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <div>
                            <p className="text-sm font-medium text-zinc-100">{mod.title}</p>
                            <p className="text-xs text-zinc-400">{mod.quests}</p>
                          </div>
                        </div>
                        <span className="text-xs font-mono tabular-nums text-zinc-300">
                          {pct}% Mastery
                        </span>
                      </div>
                      <div className="mt-3 h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 transition-all duration-200"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeId === 'arsh-mind' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-sm font-semibold text-zinc-100">
                    Life Decision Scenario Simulator
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Select a scenario target to inspect phased timelines and confidence.
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800">
                  {SCENARIO_PATHS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedScenarioId(sc.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedScenarioId === sc.id
                          ? 'bg-zinc-800 text-white'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {sc.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border border-zinc-800/90 rounded-xl bg-[#111114] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-800/70">
                  <p className="font-display text-base font-semibold text-zinc-50">
                    {currentScenario.title}
                  </p>
                  <span className="text-xs text-zinc-400">{currentScenario.risk}</span>
                </div>

                <div className="space-y-3">
                  {currentScenario.phases.map((phase) => (
                    <div key={phase.span} className="space-y-0.5">
                      <p className="text-xs font-mono text-emerald-400">{phase.span}</p>
                      <p className="text-sm text-zinc-300 leading-relaxed">{phase.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-zinc-800/70">
                  <div>
                    <p className="text-xs text-zinc-500">5-Yr Upside</p>
                    <p className="text-sm font-semibold text-zinc-100 mt-0.5">{currentScenario.upside}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Transition</p>
                    <p className="text-sm font-semibold text-zinc-100 font-mono tabular-nums mt-0.5">
                      {currentScenario.timeline}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Confidence</p>
                    <p className="text-sm font-semibold text-emerald-400 font-mono tabular-nums mt-0.5">
                      {currentScenario.confidence}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeId === 'workstation' && (
            <div className="space-y-5">
              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-100">
                  Founder Project Collaboration Board
                </h4>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Explore active early-stage ideas and toggle contributor interest.
                </p>
              </div>

              <div className="space-y-3">
                {WORKSTATION_PROJECTS.map((proj) => {
                  const joined = Boolean(joinedProjects[proj.id]);
                  return (
                    <div
                      key={proj.id}
                      className="p-4 rounded-xl border border-zinc-800/90 bg-[#111114] space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-xs text-emerald-400">{proj.status}</p>
                          <p className="font-display text-base font-semibold text-zinc-50">
                            {proj.title}
                          </p>
                          <p className="text-xs text-zinc-400">{proj.summary}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleJoinProject(proj.id)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            joined
                              ? 'bg-emerald-600 text-white'
                              : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700'
                          }`}
                        >
                          {joined ? 'Requested to Join' : 'Join Project'}
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800/70 text-xs text-zinc-500">
                        <span>{proj.tags}</span>
                        <span className="font-mono tabular-nums text-zinc-400">{proj.members}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
