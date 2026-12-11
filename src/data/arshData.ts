export type ProductId =
  | 'curiosity-box'
  | 'office-studio'
  | 'arsh-mind'
  | 'neo-financial';

export interface ProductItem {
  id: ProductId;
  index: string;
  name: string;
  category: string;
  audience: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  capabilities: string[];
  architectureSummary: string;
  deploymentModel: string;
  keyOutcomes: { label: string; value: string }[];
  featuredSpan?: boolean;
}

export interface ServiceOffering {
  index: string;
  title: string;
  cadence: string;
  summary: string;
  deliverables: string[];
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const HERO_MEDIA = {
  src: withBase('src/assets/images/arsh_hero_studio_1796983774364.jpg'),
  alt: 'Arsh.io software engineering studio and architectural workspace at dusk',
};

export const GROUP_HIGHLIGHTS = [
  {
    value: '04',
    label: 'Proprietary Products',
    detail: 'Learning, orchestration, planning, and personal finance',
  },
  {
    value: '45 Days',
    label: 'Product Launch Sprint',
    detail: 'Structured scope-to-production engineering cadence',
  },
  {
    value: 'Company-Wise',
    label: 'Agent Topology',
    detail: 'Department-level workflows configured with guardrails',
  },
  {
    value: 'Direct',
    label: 'Partner Advisory',
    detail: 'Senior engineering leadership from blueprint to launch',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'office-studio',
    index: '01',
    name: 'Office.Studio',
    category: 'Multi-Agent Orchestration',
    audience: 'Organizations & Operations Teams',
    tagline: 'Company-wise office architecture and AI agent configuration.',
    description:
      'Model your organization department by department—assign specialized AI agents to engineering, finance, support, and operations with deterministic handoffs, approval gates, and audit trails.',
    image: withBase('src/assets/images/office_studio_visual_1796983775337.jpg'),
    imageAlt: 'Isometric architectural scale model of Office.Studio interconnected department hubs',
    capabilities: [
      'Visual office floorplan mapping teams, roles, and agent desks',
      'Company-wise policy inheritance and tool-access permissions',
      'Human-in-the-loop escalation queues for high-impact actions',
    ],
    architectureSummary:
      'Office.Studio separates organizational context from individual agent prompts. Every department maintains its own memory vault, tool connectors, and escalation thresholds while sharing a unified cross-company routing bus.',
    deploymentModel: 'Dedicated Cloud VPC or Managed Enterprise Tenant',
    keyOutcomes: [
      { label: 'Department Isolation', value: 'Role-Scoped' },
      { label: 'Approval Routing', value: 'Deterministic' },
      { label: 'Audit Coverage', value: '100% Logged' },
    ],
    featuredSpan: true,
  },
  {
    id: 'curiosity-box',
    index: '02',
    name: 'Curiosity.Box',
    category: 'Gamified Learning Platform',
    audience: 'Learners, Cohorts & Institutions',
    tagline: 'Structured mastery quests that turn complex subjects into daily momentum.',
    description:
      'An interactive learning platform built around progressive challenges, visual skill trees, and rapid feedback loops so technical and foundational concepts stick through active practice.',
    image: withBase('src/assets/images/curiosity_box_visual_1796983775384.jpg'),
    imageAlt: 'Tactile matte black and amber geometric puzzle modules representing Curiosity.Box',
    capabilities: [
      'Modular challenge decks with branching mastery paths',
      'Cohort leaderboards, peer streaks, and spaced-review intervals',
      'Interactive sandboxes that test comprehension instead of passive reading',
    ],
    architectureSummary:
      'Built on an adaptive mastery engine that calibrates problem difficulty after every completed module, balancing short 8-minute daily sessions with deeper weekend synthesis projects.',
    deploymentModel: 'Web Platform & Institutional Cohort Portals',
    keyOutcomes: [
      { label: 'Session Format', value: '8–12 Min Quests' },
      { label: 'Progression', value: 'Skill-Tree Mastery' },
      { label: 'Cohort Mode', value: 'Live & Async' },
    ],
  },
  {
    id: 'arsh-mind',
    index: '03',
    name: 'ArshMind',
    category: 'AI Life Planner',
    audience: 'Founders, Builders & Individuals',
    tagline: 'Calm daily scheduling aligned to energy, priorities, and long-term horizons.',
    description:
      'An intelligent personal operating system that translates multi-quarter ambitions into realistic weekly blocks, adapting dynamically when meetings shift or energy dips.',
    image: withBase('src/assets/images/arshmind_visual_1796983775718.jpg'),
    imageAlt: 'Minimalist journal, brass compass, and monochrome monolith timepiece representing ArshMind',
    capabilities: [
      'Horizon mapping from annual goals down to protected deep-work blocks',
      'Context-aware rescheduling that protects recovery and non-negotiables',
      'Daily morning brief and evening closure reflection synthesis',
    ],
    architectureSummary:
      'ArshMind models time, cognitive load, and recurring commitments as constraints rather than an endless to-do list, ensuring your calendar reflects actual capacity.',
    deploymentModel: 'Cross-Device Web & Mobile Companion',
    keyOutcomes: [
      { label: 'Planning Layers', value: 'Daily to Annual' },
      { label: 'Calendar Sync', value: 'Two-Way Real-Time' },
      { label: 'Review Cadence', value: 'Morning & Evening' },
    ],
  },
  {
    id: 'neo-financial',
    index: '04',
    name: 'Neo Financial Planner',
    category: 'Personal Finance & Ledger',
    audience: 'Individuals & Household Portfolios',
    tagline: 'Clear cashflow tracking, allocation targets, and recurring spend intelligence.',
    description:
      'A disciplined personal finance manager engineered for total ledger clarity—monitor multi-account cashflow, runway reserves, recurring obligations, and goal-based savings in one view.',
    image: withBase('src/assets/images/neo_finance_visual_1796983776075.jpg'),
    imageAlt: 'Milled titanium ascending bar blocks beside an optical glass prism representing Neo Financial Planner',
    capabilities: [
      'Unified income, expense, and net-worth ledger with tabular precision',
      'Automated recurring commitment detection and variance alerts',
      'Scenario modeling for major purchases, reserves, and savings milestones',
    ],
    architectureSummary:
      'Designed around double-entry accuracy and zero visual noise, Neo Financial Planner turns fragmented account statements into clear monthly allocation ratios and forward cashflow projections.',
    deploymentModel: 'Encrypted Cloud & Private Export Ledger',
    keyOutcomes: [
      { label: 'Cashflow Clarity', value: 'Monthly & Rolling' },
      { label: 'Ledger Integrity', value: 'Double-Entry' },
      { label: 'Data Portability', value: 'CSV / JSON Export' },
    ],
    featuredSpan: true,
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    index: '01',
    title: 'Rapid Product Launchpad',
    cadence: '45-Day Delivery Sprint',
    summary:
      'From validated product specification to production web or mobile software. Ideal for founders and business units launching new digital products without assembling a full department from scratch.',
    deliverables: [
      'Product architecture, data model, and UI system specification',
      'Full-stack production build with authentication, billing, and telemetry',
      'Deployment pipeline, documentation, and post-launch handover',
    ],
  },
  {
    index: '02',
    title: 'Enterprise Agent & Office Orchestration',
    cadence: '4–8 Week Implementation',
    summary:
      'Custom Office.Studio deployments and tailored multi-agent pipelines wired directly into your internal CRMs, ERP databases, knowledge bases, and approval workflows.',
    deliverables: [
      'Department workflow audit and human-in-the-loop boundary mapping',
      'Tool integrations with role-based permissions and audit logging',
      'Evaluation benchmarks to measure accuracy and latency before rollout',
    ],
  },
  {
    index: '03',
    title: 'Dedicated Product Engineering',
    cadence: 'Ongoing Quarterly Retainer',
    summary:
      'Embedded senior engineering and product design capacity operating as an extension of your core team to ship high-stakes features, modernize legacy platforms, and sustain velocity.',
    deliverables: [
      'Weekly production releases with transparent sprint demos',
      'Performance optimization, security hardening, and test coverage',
      'Direct Slack and architectural review access with Arsh.io principals',
    ],
  },
];

export const PROOF_METRICS = [
  {
    metric: '45 Days',
    context: 'Standard MVP to production launch window',
  },
  {
    metric: '4 Live Platforms',
    context: 'Owned and operated under the Arsh.io product group',
  },
  {
    metric: '99.95%',
    context: 'Target service availability across managed cloud tenants',
  },
  {
    metric: '24 Hours',
    context: 'Response turnaround on discovery calls and project briefs',
  },
];

export const APPROACH_PRINCIPLES = [
  {
    index: '01',
    title: 'Ship Focused Systems',
    body: 'Every product under Arsh.io solves a single domain deeply rather than bundling bloated checklists. Software should reduce cognitive load on day one.',
  },
  {
    index: '02',
    title: 'Deterministic Guardrails Around AI',
    body: 'Whether orchestrating company agents in Office.Studio or scheduling deep work in ArshMind, probabilistic models stay bounded by explicit rules and user control.',
  },
  {
    index: '03',
    title: 'Unified Engineering Standards',
    body: 'Insights gained from running our own consumer and enterprise platforms feed directly into client builds—eliminating guesswork around scale, security, and craft.',
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    heading: '1. Scope & Acceptance of Terms',
    paragraphs: [
      'These Terms and Conditions ("Terms") govern your access to and use of the Arsh.io parent website, advisory and software engineering services, and the suite of proprietary products operated by Arsh.io ("Arsh.io", "we", "us"), including Curiosity.Box, Office.Studio, ArshMind, and Neo Financial Planner.',
      'By accessing our websites, scheduling a consultation, commissioning engineering services, or creating an account on any Arsh.io product, you agree to be bound by these Terms. Where a separate Master Services Agreement (MSA) or Enterprise License Agreement is executed in writing, that signed agreement takes precedence for the covered engagement.',
    ],
  },
  {
    id: 'ecosystem',
    heading: '2. Product Ecosystem Terms',
    paragraphs: [
      'Curiosity.Box: Educational content, skill trees, and cohort analytics are provided for structured learning. Institutional administrators are responsible for managing cohort member access within their licensed seat limits.',
      'Office.Studio: Organizations configuring company-wise offices and AI agents retain full responsibility for internal permissions, API credentials connected to third-party tools, and human review of automated external actions.',
      'ArshMind: Planning recommendations, schedule adjustments, and daily syntheses are productivity aids and do not constitute medical, psychological, or professional advisory services.',
      'Neo Financial Planner: Cashflow summaries, allocation ratios, and financial projections are informational tools derived from data you enter or connect. Arsh.io does not provide regulated investment, tax, or legal advice.',
    ],
  },
  {
    id: 'services',
    heading: '3. Client Services, Sprints & Bookings',
    paragraphs: [
      'Discovery calls scheduled through our booking interface are non-binding consultations designed to evaluate technical scope, timelines, and commercial fit. Fixed-scope engagements such as the 45-Day Product Launchpad begin only upon written Statement of Work (SOW) signature and initial milestone settlement.',
      'Clients must provide timely feedback, domain credentials, and staging approvals as outlined in the applicable SOW to maintain agreed delivery cadences.',
    ],
  },
  {
    id: 'ip',
    heading: '4. Intellectual Property',
    paragraphs: [
      'All proprietary platforms, visual systems, source code, orchestration engines, and trademarks—including Arsh.io, Curiosity.Box, Office.Studio, ArshMind, and Neo Financial Planner—remain the exclusive intellectual property of Arsh.io unless expressly transferred in writing.',
      'For custom product engineering engagements, assignment of bespoke deliverables upon full payment is governed by the executed MSA/SOW, excluding pre-existing Arsh.io frameworks, starter libraries, and reusable infrastructure modules.',
    ],
  },
  {
    id: 'liability',
    heading: '5. Confidentiality & Limitation of Liability',
    paragraphs: [
      'Both parties agree to treat non-public business specifications, technical architectures, pricing proposals, and user datasets shared during discovery or active delivery as strictly confidential.',
      'To the maximum extent permitted by applicable law, Arsh.io provides its public websites and self-serve software tiers on an "as available" basis and shall not be liable for indirect, incidental, or consequential damages, or losses exceeding the fees paid to Arsh.io in the twelve (12) months preceding the claim.',
    ],
  },
  {
    id: 'governing-law',
    heading: '6. Modifications & Contact',
    paragraphs: [
      'We may update these Terms periodically to reflect new products, regulatory obligations, or service structures. Material updates will be indicated by the effective date posted at the top of this notice. Questions regarding these Terms may be directed to legal@arsh.io.',
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'collection',
    heading: '1. Information We Collect',
    paragraphs: [
      'Contact & Booking Details: When you book a discovery call or submit a project inquiry on Arsh.io, we collect your name, work email, organization name, selected product or service track, preferred consultation time, and project summary.',
      'Account & Product Data: Across Curiosity.Box, Office.Studio, ArshMind, and Neo Financial Planner, we process only the operational inputs required to deliver core functionality—such as learning progress, workspace agent configurations, calendar preferences, or personal ledger entries you supply.',
      'Technical Diagnostics: Essential session tokens, security audit logs, and aggregated performance telemetry necessary to prevent abuse and maintain service reliability.',
    ],
  },
  {
    id: 'usage',
    heading: '2. How We Use Information',
    paragraphs: [
      'We use submitted information strictly to coordinate requested consultations, deliver contracted engineering services, operate and secure our four software products, and fulfill statutory compliance obligations.',
      'Arsh.io does not sell personal data, financial ledger records, or private organizational agent workflows to third-party data brokers or advertising networks.',
    ],
  },
  {
    id: 'ai-data',
    heading: '3. AI Processing & Organizational Isolation',
    paragraphs: [
      'In Office.Studio and ArshMind, workspace prompts, department contexts, and planning inputs are processed strictly within isolated tenant boundaries. Enterprise organizational data is never pooled to train public foundation models.',
      'In Neo Financial Planner, personal ledger entries and account balances are encrypted at rest and in transit, with user-controlled export and deletion capabilities.',
    ],
  },
  {
    id: 'retention',
    heading: '4. Data Retention & Security',
    paragraphs: [
      'Inquiry and consultation records are retained for active commercial follow-up and deleted upon verified request. Product account data is retained while your workspace remains active and purged within thirty (30) days of verified account closure, subject to mandatory accounting retention laws.',
      'All endpoints enforce TLS 1.3 encryption in transit, role-based access control internally, and regular infrastructure security reviews.',
    ],
  },
  {
    id: 'rights',
    heading: '5. Your Rights & Privacy Contact',
    paragraphs: [
      'Depending on your jurisdiction, you have the right to access, correct, export, or request deletion of your personal information, as well as to withdraw consent for non-essential communications.',
      'To exercise privacy rights or raise a data governance question regarding any Arsh.io product or service, contact our Data Protection Officer at privacy@arsh.io.',
    ],
  },
];
