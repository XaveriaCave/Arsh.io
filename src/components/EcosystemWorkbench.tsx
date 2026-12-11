import { useState } from 'react';
import { ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { PRODUCTS, ProductId } from '../data/arshData';

interface EcosystemWorkbenchProps {
  onBookProduct: (productName: string) => void;
}

const DEPARTMENTS = [
  {
    id: 'engineering',
    name: 'Engineering Desk',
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
  {
    id: 'growth',
    name: 'Customer & Support',
    agents: [
      { role: 'Tier-1 Diagnostic Router', model: 'KB-Grounded', mode: 'Live Queue' },
      { role: 'Renewal Risk Briefings', model: 'CRM-Synced', mode: 'Weekly Digest' },
    ],
    routingRule: 'Escalates SLA-sensitive enterprise tickets within 180 seconds.',
  },
];

const QUEST_MODULES = [
  { id: 'q1', title: 'Systems & Mental Models', quests: '6 Quests', mastery: 100, completed: true },
  { id: 'q2', title: 'Applied Probability & Logic', quests: '8 Quests', mastery: 75, completed: false },
  { id: 'q3', title: 'Interactive Architecture Lab', quests: '5 Quests', mastery: 40, completed: false },
];

const PLANNER_BLOCKS = [
  { time: '07:30 – 09:30', block: 'Deep Architecture & Strategy', horizon: 'Q2 Launch Priority', energy: 'Peak Focus' },
  { time: '10:00 – 11:30', block: 'Partner & Product Reviews', horizon: 'Team Sync', energy: 'Collaborative' },
  { time: '14:00 – 16:00', block: 'Protected Build Sprint', horizon: 'Milestone 03', energy: 'Steady Execution' },
  { time: '17:30 – 18:00', block: 'Daily Closure & Next-Day Prep', horizon: 'Habit Loop', energy: 'Low Load' },
];

const LEDGER_ALLOCATIONS = [
  { category: 'Operating Runway Reserve', ratio: '32%', monthly: '$4,200.00', delta: '+4.2%' },
  { category: 'Long-Term Index & Treasury', ratio: '28%', monthly: '$3,675.00', delta: '+1.8%' },
  { category: 'Core Living & Commitments', ratio: '30%', monthly: '$3,937.50', delta: '-2.1%' },
  { category: 'Discretionary & Learning', ratio: '10%', monthly: '$1,312.50', delta: '0.0%' },
];

export function EcosystemWorkbench({ onBookProduct }: EcosystemWorkbenchProps) {
  const [activeId, setActiveId] = useState<ProductId>('office-studio');
  const [selectedDept, setSelectedDept] = useState<string>('engineering');
  const [completedQuests, setCompletedQuests] = useState<Record<string, boolean>>({
    q1: true,
    q2: false,
    q3: false,
  });
  const [plannerHorizon, setPlannerHorizon] = useState<'today' | 'week'>('today');

  const activeProduct = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];
  const currentDept = DEPARTMENTS.find((d) => d.id === selectedDept) ?? DEPARTMENTS[0];

  const toggleQuest = (id: string) => {
    setCompletedQuests((prev) => ({ ...prev, [id]: !prev[id] }));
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
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'bg-blue-600 text-white'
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
                  <ChevronRight className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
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
            <button
              type="button"
              onClick={() => onBookProduct(activeProduct.name)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request {activeProduct.name} Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Domain-Native Interactive Product Canvas */}
        <div className="lg:col-span-7 p-6 lg:p-8 bg-[#0C0C0F]">
          {activeId === 'office-studio' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-sm font-semibold text-zinc-100">
                    Company Topology &amp; Agent Routing
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Select a company department to inspect agent policies and escalation gates.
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
                      <span className="text-xs font-mono tabular-nums text-blue-400">
                        {agent.mode}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 bg-zinc-950/70 border-t border-zinc-800/80 text-xs text-zinc-400">
                  Guardrail: <span className="text-zinc-200">{currentDept.routingRule}</span>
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
                                ? 'bg-blue-600 border-blue-500 text-white'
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
                          className="h-full bg-blue-500 transition-all duration-200"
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
                    Energy-Calibrated Schedule
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Protected focus blocks balanced against cognitive recovery.
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setPlannerHorizon('today')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      plannerHorizon === 'today'
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Daily Blocks
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlannerHorizon('week')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      plannerHorizon === 'week'
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Weekly Capacity
                  </button>
                </div>
              </div>

              {plannerHorizon === 'today' ? (
                <div className="border border-zinc-800/90 rounded-xl divide-y divide-zinc-800/70 bg-[#111114]">
                  {PLANNER_BLOCKS.map((item) => (
                    <div
                      key={item.time}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-mono tabular-nums text-zinc-400 w-28 shrink-0">
                          {item.time}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-zinc-100">{item.block}</p>
                          <p className="text-xs text-zinc-400">{item.horizon}</p>
                        </div>
                      </div>
                      <span className="text-xs text-blue-400">{item.energy}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl border border-zinc-800/90 bg-[#111114]">
                    <p className="text-xs text-zinc-400">Deep Work Allocated</p>
                    <p className="font-display text-2xl font-semibold text-zinc-50 font-mono tabular-nums mt-2">
                      18.5 hrs
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">Protected morning cadence</p>
                  </div>
                  <div className="p-4 rounded-xl border border-zinc-800/90 bg-[#111114]">
                    <p className="text-xs text-zinc-400">Active Milestones</p>
                    <p className="font-display text-2xl font-semibold text-zinc-50 font-mono tabular-nums mt-2">
                      03
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">Aligned to Q2 objectives</p>
                  </div>
                  <div className="p-4 rounded-xl border border-zinc-800/90 bg-[#111114]">
                    <p className="text-xs text-zinc-400">Recovery Buffer</p>
                    <p className="font-display text-2xl font-semibold text-zinc-50 font-mono tabular-nums mt-2">
                      24%
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">Zero back-to-back overload</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeId === 'neo-financial' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-sm font-semibold text-zinc-100">
                    Monthly Cashflow Allocation Ledger
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Sample household allocation model with rolling variance tracking.
                  </p>
                </div>
                <span className="text-xs font-mono tabular-nums text-zinc-300">
                  Net Inflow · $13,125.00
                </span>
              </div>

              <div className="border border-zinc-800/90 rounded-xl overflow-hidden bg-[#111114]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800/80 text-xs text-zinc-400">
                      <th className="py-3 px-4 font-medium">Allocation Bucket</th>
                      <th className="py-3 px-4 font-medium text-right">Target Share</th>
                      <th className="py-3 px-4 font-medium text-right">Monthly Amount</th>
                      <th className="py-3 px-4 font-medium text-right">MoM Delta</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/70 text-sm">
                    {LEDGER_ALLOCATIONS.map((row) => (
                      <tr key={row.category}>
                        <td className="py-3 px-4 text-zinc-100 font-medium">{row.category}</td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-zinc-300">
                          {row.ratio}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-zinc-100">
                          {row.monthly}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-blue-400">
                          {row.delta}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
