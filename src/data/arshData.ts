export type ProductId =
  | 'curiosity-box'
  | 'office-studio'
  | 'arsh-mind'
  | 'workstation';

export interface ProductImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProductItem {
  id: ProductId;
  index: string;
  name: string;
  category: string;
  audience: string;
  tagline: string;
  description: string;
  images: ProductImage[];
  liveUrl?: string;
  githubUrl?: string;
  techStack: string[];
  capabilities: string[];
  architectureSummary: string;
  deploymentModel: string;
  keyOutcomes: { label: string; value: string }[];
  featuredSpan?: boolean;
}

export interface VentureLabItem {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ServiceOffering {
  index: string;
  title: string;
  cadence: string;
  summary: string;
  stack: string[];
  deliverables: string[];
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const CONTACT_INFO = {
  email: 'testingnewold@gmail.com',
  phoneDisplay: '8004461014',
  phoneHref: 'tel:8004461014',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/login' },
    { label: 'X (Twitter)', href: 'https://x.com/i/flow/login' },
    { label: 'Instagram', href: 'https://www.instagram.com/accounts/login/' },
  ],
};

export const HERO_MEDIA = {
  src: withBase('src/assets/images/arsh_hero_studio_1796983774364.jpg'),
  alt: 'Arsh.io software engineering studio and architectural workspace at dusk',
};

export const GROUP_HIGHLIGHTS = [
  {
    value: '04',
    label: 'Core Products',
    detail: '3D orchestration, learning quests, scenario planning, and founder collaboration',
  },
  {
    value: '45 Days',
    label: 'Product Launch Sprint',
    detail: 'Structured scope-to-production engineering cadence',
  },
  {
    value: '3D + AI',
    label: 'Spatial & Agent Systems',
    detail: 'WebGL workspaces combined with deterministic agent workflows',
  },
  {
    value: 'Full-Stack',
    label: 'Production Delivery',
    detail: 'React, Three.js, Django, PostgreSQL, Firebase, and Odoo',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'office-studio',
    index: '01',
    name: 'Office.Studio',
    category: 'Multi-Agent 3D Workspace',
    audience: 'Organizations & Operations Teams',
    tagline: '2D CAD & 3D WebGL office architecture staffed with company-wise AI agents.',
    description:
      'Build your company entity, lay out multi-suite office floors in 2D floor-polygon CAD and an interactive 3D WebGL playground, and configure AI employee agents per office with integrated accounting and PDF invoicing.',
    images: [
      {
        src: withBase('assets/aistudio/office-studio_3cfbe824.png'),
        alt: 'Office.Studio 3D WebGL workspace showing company hierarchy, spatial views, and executive suite',
        caption: '3D WebGL Playground & Spatial Suite',
      },
      {
        src: withBase('assets/aistudio/office.studio.ws___Enterprise_Spatial_Architecture___3D_Matrix__2__209df048.png'),
        alt: 'Office.Studio 3D playground with asset catalog, room specs, and night lighting mode',
        caption: 'Asset Catalog, Room Specs & Lighting',
      },
      {
        src: withBase('assets/aistudio/office.studio.ws___Enterprise_Spatial_Architecture___3D_Matrix_315f2dc3.png'),
        alt: 'Office.Studio platform landing matrix showcasing 3D spatial architecture and GAAP runway projections',
        caption: 'Enterprise Spatial Matrix Overview',
      },
      {
        src: withBase('assets/aistudio/office.studio.ws___Enterprise_Spatial_Architecture___3D_Matrix__3__d9a9627f.png'),
        alt: 'Office.Studio company profile configuration modal with legal registration and tax fields',
        caption: 'Company Profile & Legal Entity Setup',
      },
      {
        src: withBase('assets/aistudio/office.studio.ws___Enterprise_Spatial_Architecture___3D_Matrix__1__4b8a29e7.png'),
        alt: 'Office.Studio spawn new office agent modal with hierarchy level and accounting controller toggle',
        caption: 'Per-Office AI Agent & Controller Config',
      },
    ],
    liveUrl: 'https://xaveriacave.github.io/OfficeStudio/',
    githubUrl: 'https://github.com/XaveriaCave/OfficeStudio',
    techStack: ['React', 'Three.js', 'TypeScript', 'Tailwind CSS', 'Express', '@google/genai', 'jsPDF'],
    capabilities: [
      '3D WebGL playground with drag-and-drop furniture, Daylight/Sunset/Night lighting, and Smart Cutaway views',
      '2D floor-polygon CAD studio with live Split 2D + 3D editing and Company/Campus hierarchy trees',
      'Per-office AI employee agent configuration paired with department accounting and PDF invoice generation',
    ],
    architectureSummary:
      'Office.Studio unifies spatial company modeling with multi-agent orchestration. Teams map physical or virtual suites in 2D CAD / 3D WebGL while assigning scoped AI agents, permissions, and accounting workflows to each office entity.',
    deploymentModel: 'Web Studio · Dedicated or Managed Cloud Workspace',
    keyOutcomes: [
      { label: 'Spatial Engine', value: '2D CAD + 3D WebGL' },
      { label: 'Agent Scope', value: 'Per-Office & Role' },
      { label: 'Financials', value: 'Accounting + PDF' },
    ],
    featuredSpan: true,
  },
  {
    id: 'curiosity-box',
    index: '02',
    name: 'Curiosity.Box',
    category: 'Gamified Learning Platform',
    audience: 'Learners, Cohorts & Institutions',
    tagline: 'Structured mastery quests that turn complex technical subjects into interactive practice.',
    description:
      'An interactive learning platform built around progressive challenges, visual skill trees, and hands-on simulation sandboxes so learners build durable mastery through active problem solving rather than passive reading.',
    images: [
      {
        src: withBase('assets/aistudio/Curiousity_Box.io___Visual_Learning_Tracks___AI_Quizzes__1__cfdd1f58.png'),
        alt: 'Curiosity.Box dark mode dashboard showing visual engineering tracks, XP, daily streak, and room coins',
        caption: 'Visual Engineering Tracks & Progress Snapshot',
      },
      {
        src: withBase('assets/aistudio/Curiousity_Box.io___Visual_Learning_Tracks___AI_Quizzes__4__7f386a52.png'),
        alt: 'Curiosity.Box courses and tracks grid covering DBMS, Computer Networking, System Design, and Big Data',
        caption: 'Curated Courses, Cheat Sheets & Track Quizzes',
      },
      {
        src: withBase('assets/aistudio/Curiousity_Box.io___Visual_Learning_Tracks___AI_Quizzes__3__e16be964.png'),
        alt: 'Curiosity.Box active curriculum view with format filters for mindmaps, GIFs, memes, and Gemini AI quizzes',
        caption: 'Visual Feed, Mindmaps & Track AI Quizzes',
      },
      {
        src: withBase('assets/aistudio/Curiousity_Box.io___Visual_Learning_Tracks___AI_Quizzes__2__e1be05b3.png'),
        alt: 'Curiosity.Box interactive 3D My Room study environment with decor shop and streak unlocks',
        caption: 'Interactive 3D Study Room & Streak Unlocks',
      },
      {
        src: withBase('assets/aistudio/Curiousity_Box.io___Visual_Learning_Tracks___AI_Quizzes_77af2fa8.png'),
        alt: 'Curiosity.Box light theme workspace with quick actions for AI Quiz, Decor Shop, and Desk Notes',
        caption: 'Light Theme & Quick Study Actions',
      },
    ],
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Interactive Sandboxes', 'AI Content Engine'],
    capabilities: [
      'Modular challenge decks with branching mastery paths and spaced-review intervals',
      'Interactive visual classrooms and simulation sandboxes for hands-on testing',
      'Cohort progress tracking, streaks, and adaptive difficulty calibration',
    ],
    architectureSummary:
      'Built on an adaptive mastery engine that pairs concise daily quests with interactive visual sandboxes, calibrating problem difficulty after each completed module.',
    deploymentModel: 'Web Platform & Institutional Cohort Portals',
    keyOutcomes: [
      { label: 'Session Format', value: '8–12 Min Quests' },
      { label: 'Progression', value: 'Skill-Tree Mastery' },
      { label: 'Format', value: 'Interactive Labs' },
    ],
  },
  {
    id: 'arsh-mind',
    index: '03',
    name: 'ArshMind',
    category: 'AI Life & Scenario Planner',
    audience: 'Founders, Builders & Individuals',
    tagline: 'Model multi-year life decisions, career transitions, and daily execution paths.',
    description:
      'An AI decision and life planning engine that lets you explore career, venture, and personal scenarios side by side—mapping 1–4 year transition timelines, viability scores, and milestone execution powered by Gemini AI and RAG.',
    images: [
      {
        src: withBase('assets/aistudio/ArshMind__1__0cd43576.png'),
        alt: 'ArshMind scenario engine comparing Upskill and Switch against Stay and Optimize with 5-year yield and retained delta metrics',
        caption: 'Scenario Engine & 5Y Yield Modeling',
      },
      {
        src: withBase('assets/aistudio/ArshMind__2__a27a5050.png'),
        alt: 'ArshMind Action Plan view with Phase I milestones, category filters, and active vector controls',
        caption: 'Phased Action Plan & Milestone Tracking',
      },
      {
        src: withBase('assets/aistudio/arshmind-preview_d261b706.png'),
        alt: 'ArshMind path viability simulation interface comparing multi-year career and venture life paths',
        caption: 'Path Comparison & Viability Matrix',
      },
    ],
    liveUrl: 'https://arshmind2.web.app/',
    githubUrl: 'https://github.com/XaveriaCave/arshMind',
    techStack: ['Firebase', 'Firestore', 'Node.js', 'Render', 'Gemini AI', 'RAG', 'Dodo Payments'],
    capabilities: [
      'Scenario simulation engine comparing paths like career switches, launching a venture, or relocating',
      'Phased multi-year transition roadmaps with 5-year upside, timeline ranges, and viability scoring',
      'Production auth, checkout, and webhook tracking via Firebase Admin SDK and Dodo Payments',
    ],
    architectureSummary:
      'ArshMind pairs retrieval-augmented Gemini reasoning with structured multi-horizon simulation models, hosted on Firebase with a Node.js backend on Render and Dodo Payments billing.',
    deploymentModel: 'Firebase Web App + Render Node.js Backend',
    keyOutcomes: [
      { label: 'Decision Engine', value: 'Scenario Matrix' },
      { label: 'AI Stack', value: 'Gemini + RAG' },
      { label: 'Billing', value: 'Dodo Payments' },
    ],
  },
  {
    id: 'workstation',
    index: '04',
    name: 'Workstation',
    category: 'Founder Collaboration Platform',
    audience: 'Founders, Builders & Contributors',
    tagline: 'Turn early ideas into active collaborative projects with teams, thoughts, and AI workers.',
    description:
      'A collaborative build workspace where founders publish product concepts, recruit technical contributors, organize team roles, and move ideas from initial validation to active shipping milestones.',
    images: [
      {
        src: withBase('assets/aistudio/Explore_-_Workstation_Hub_829e94c5.png'),
        alt: 'Workstation Hub explore view with venture discovery feed, filters, and collaboration sidebar',
        caption: 'Explore Hub — Ventures & Collaborators',
      },
      {
        src: withBase('assets/aistudio/AI_Workers_-_Workstation_Hub__1__8387b957.png'),
        alt: 'Workstation Hub AI Workers directory and live chat workspace featuring AI Analyst, Coder, Designer, Marketer, and Researcher',
        caption: 'AI Workers Directory & Research Chat',
      },
      {
        src: withBase('assets/aistudio/AI_Workers_-_Workstation_Hub_275e72ab.png'),
        alt: 'Workstation Hub AI Workers tools panel with Code Generator, Data Analyzer, Content Writer, Image Generator, and API Tester',
        caption: 'AI Worker Execution Tools Suite',
      },
      {
        src: withBase('assets/aistudio/workstation-preview_88fa9845.png'),
        alt: 'Workstation founder collaboration project page showing team members and contributors',
        caption: 'Project Workspace & Contributor Roles',
      },
      {
        src: withBase('assets/aistudio/CarbonTrace__Climate_impact_API_-_Workstation_Hub_b0e3bf81.png'),
        alt: 'CarbonTrace Climate impact API project detail view inside Workstation Hub with discussion and team card',
        caption: 'Venture Detail, Team & Discussion',
      },
    ],
    liveUrl: 'https://adarshmsd1.pythonanywhere.com/',
    githubUrl: 'https://github.com/XaveriaCave/Workstation',
    techStack: ['Django', 'DRF', 'PostgreSQL', 'Tailwind CSS'],
    capabilities: [
      'Structured project hubs with status tracking, open contributor discovery, and supporter counts',
      'Built-in Network, Thoughts feed, and AI Workers workspace tabs for execution coordination',
      'DRF-powered REST APIs, authentication, and PostgreSQL relational team management',
    ],
    architectureSummary:
      'Workstation combines Django REST Framework and PostgreSQL on the backend with a focused collaboration interface so founders can recruit contributors and manage project execution in one place.',
    deploymentModel: 'Django + PostgreSQL Web Platform',
    keyOutcomes: [
      { label: 'API Layer', value: 'Django DRF' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Workflow', value: 'Idea to Team' },
    ],
    featuredSpan: true,
  },
];

export const VENTURE_LABS: VentureLabItem[] = [
  {
    id: 'pacific-mind-teams',
    index: '01',
    name: 'Pacific Mind Teams',
    category: '3D Multi-Agent Swarm',
    description:
      '3D isometric agent workspace running a Supervisor, Writer, Auditor, and Publisher delegation loop backed by Gemini, RAG, and VectorDB.',
    image: withBase('assets/aistudio/pacific-mind-teams_b5c2bd77.png'),
    imageAlt: 'Pacific Mind Teams 3D isometric multi-agent swarm workspace and pod studio',
    stack: ['React', 'Three.js', 'TypeScript', '@google/genai', 'RAG', 'LangFlow'],
    liveUrl: 'https://xaveriacave.github.io/Pacific-Mind-Teams',
    githubUrl: 'https://github.com/XaveriaCave/Pacific-Mind-Teams',
  },
  {
    id: 'arshcorp',
    index: '02',
    name: 'ArshCorp',
    category: 'Business Simulation Game',
    description:
      'Real-time business strategy game combining property acquisition, building upgrade ladders, banking loans, mortgaging, and stock market mechanics.',
    image: withBase('assets/aistudio/arshcorp-preview_c455e2a5.png'),
    imageAlt: 'ArshCorp business simulation grid with portfolio stats and asset upgrade ladder',
    stack: ['TypeScript', 'Firebase Auth', 'Firestore'],
    liveUrl: 'https://arshcorp-97b15.web.app/',
    githubUrl: 'https://github.com/XaveriaCave/ArshCorp',
  },
  {
    id: 'neo-financial',
    index: '03',
    name: 'Neo Financial Planner',
    category: 'Personal Finance & Allocations',
    description:
      'Interactive financial allocations and return compounding engine tracking total income, monthly expenses, net savings rate, multi-asset portfolio totals, and real-time category budget alerts.',
    image: withBase('assets/aistudio/nfp_6dc3ecc2.png'),
    imageAlt: 'Neo Financial Planner dashboard displaying income, net savings, portfolio, and budget alerts',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Compounding Engine'],
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    index: '01',
    title: '3D Spatial & Interactive WebGL Systems',
    cadence: '4–6 Week Build Sprint',
    summary:
      'Custom browser-based 3D environments, 2D floorplan CAD editors, and interactive visual sandboxes built for architectural planning, simulation, and product visualization.',
    stack: ['React', 'Three.js', 'TypeScript', '2D CAD', 'WebGL', 'Tailwind CSS'],
    deliverables: [
      'Split 2D CAD and 3D WebGL viewports with orbit, pan, and cutaway controls',
      'Drag-and-drop asset placement, lighting states, and custom scene serialization',
      '60fps browser rendering tuned for desktop and modern mobile viewports',
    ],
  },
  {
    index: '02',
    title: 'Applied AI & Multi-Agent Orchestration',
    cadence: '4–8 Week Implementation',
    summary:
      'Production multi-agent workspaces and domain-grounded AI pipelines modeled on Office.Studio and Pacific Mind Teams—with explicit delegation loops, RAG grounding, and safety cutoffs.',
    stack: ['@google/genai', 'Gemini', 'RAG', 'VectorDB', 'LangFlow', 'Transformers'],
    deliverables: [
      'Supervisor, specialist, and auditor agent routing with deterministic handoffs',
      'Retrieval-augmented knowledge grounding over internal documents and schemas',
      'Human-in-the-loop approval gates, turn limits, and structured output validation',
    ],
  },
  {
    index: '03',
    title: 'Full-Stack Platforms, Payments & Cloud',
    cadence: '45-Day Product Launchpad',
    summary:
      'End-to-end web application delivery taking new products from architecture to live production—including authentication, REST APIs, relational/cloud databases, and payment webhooks.',
    stack: ['Django / DRF', 'Node.js / Express', 'PostgreSQL', 'MongoDB', 'Firebase', 'Dodo Payments', 'AWS'],
    deliverables: [
      'Production frontend paired with Django DRF or Node/Express backend services',
      'Checkout flows, subscription status tracking, and verified webhook pipelines',
      'Deployment on AWS, Render, Firebase, or static edge with clean CI/CD',
    ],
  },
  {
    index: '04',
    title: 'Enterprise ERP & Data Intelligence',
    cadence: 'Custom Scope or Retainer',
    summary:
      'Deep Odoo module development, high-throughput relational data connectors, and executive BI pipelines built for operational teams.',
    stack: ['Odoo ORM', 'Odoo Owl', 'QWeb', 'Python', 'Power BI', 'Tableau'],
    deliverables: [
      'Full-stack Odoo customization across ORM models, Owl components, and QWeb views',
      'High-speed Python + PostgreSQL data ingestion and synchronization connectors',
      'Automated SQL transformation pipelines feeding real-time Power BI / Tableau dashboards',
    ],
  },
];

export const PROOF_METRICS = [
  {
    metric: '45 Days',
    context: 'Standard MVP to production launch window, tailored to your scope',
  },
  {
    metric: '7 Live Builds',
    context: 'Products & labs operated across the Arsh.io ecosystem',
  },
  {
    metric: '2D + 3D + AI',
    context: 'Full-stack spatial, agentic, and transactional architecture',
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
    body: 'Whether orchestrating company agents in Office.Studio or modeling decisions in ArshMind, probabilistic models stay bounded by explicit rules and user control.',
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
      'These Terms and Conditions ("Terms") govern your access to and use of the Arsh.io parent website, advisory and software engineering services, and the suite of proprietary products operated by Arsh.io ("Arsh.io", "we", "us"), including Office.Studio, Curiosity.Box, ArshMind, Workstation, and Neo Financial Planner.',
      'By accessing our websites, scheduling a consultation, commissioning engineering services, or creating an account on any Arsh.io product, you agree to be bound by these Terms. Where a separate Master Services Agreement (MSA) or Enterprise License Agreement is executed in writing, that signed agreement takes precedence for the covered engagement.',
    ],
  },
  {
    id: 'ecosystem',
    heading: '2. Product Ecosystem Terms',
    paragraphs: [
      'Office.Studio: Organizations configuring company-wise offices and AI agents retain full responsibility for internal permissions, API credentials connected to third-party tools, and human review of automated external actions.',
      'Curiosity.Box: Educational content, skill trees, and cohort analytics are provided for structured learning. Institutional administrators are responsible for managing cohort member access within their licensed seat limits.',
      'ArshMind: Scenario simulations, transition projections, and planning recommendations are decision-support aids and do not constitute medical, psychological, or professional advisory services.',
      'Workstation & Neo Financial Planner: Project collaboration boards are governed by workspace contributor guidelines, and financial allocation summaries are informational tools only—Arsh.io does not provide regulated investment, tax, or legal advice.',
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
      'All proprietary platforms, visual systems, source code, orchestration engines, and trademarks—including Arsh.io, Office.Studio, Curiosity.Box, ArshMind, Workstation, and Neo Financial Planner—remain the exclusive intellectual property of Arsh.io unless expressly transferred in writing.',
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
      'We may update these Terms periodically to reflect new products, regulatory obligations, or service structures. Material updates will be indicated by the effective date posted at the top of this notice. Questions regarding these Terms may be directed to testingnewold@gmail.com.',
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'collection',
    heading: '1. Information We Collect',
    paragraphs: [
      'Contact & Booking Details: When you book a discovery call or submit a project inquiry on Arsh.io, we collect your name, work email, organization name, selected product or service track, preferred consultation time, and project summary.',
      'Account & Product Data: Across Office.Studio, Curiosity.Box, ArshMind, Workstation, and Neo Financial Planner, we process only the operational inputs required to deliver core functionality—such as workspace agent configurations, learning progress, scenario inputs, project listings, or personal ledger entries you supply.',
      'Technical Diagnostics: Essential session tokens, security audit logs, and aggregated performance telemetry necessary to prevent abuse and maintain service reliability.',
    ],
  },
  {
    id: 'usage',
    heading: '2. How We Use Information',
    paragraphs: [
      'We use submitted information strictly to coordinate requested consultations, deliver contracted engineering services, operate and secure our software products, and fulfill statutory compliance obligations.',
      'Arsh.io does not sell personal data, financial ledger records, or private organizational agent workflows to third-party data brokers or advertising networks.',
    ],
  },
  {
    id: 'ai-data',
    heading: '3. AI Processing & Organizational Isolation',
    paragraphs: [
      'In Office.Studio and ArshMind, workspace prompts, department contexts, and planning inputs are processed strictly within isolated tenant boundaries. Enterprise organizational data is never pooled to train public foundation models.',
      'In Neo Financial Planner, personal ledger entries and account balances are protected with user-controlled export and deletion capabilities.',
    ],
  },
  {
    id: 'retention',
    heading: '4. Data Retention & Security',
    paragraphs: [
      'Inquiry and consultation records are retained for active commercial follow-up and deleted upon verified request. Product account data is retained while your workspace remains active and purged within thirty (30) days of verified account closure, subject to mandatory accounting retention laws.',
      'All endpoints enforce TLS encryption in transit, role-based access control internally, and regular infrastructure security reviews.',
    ],
  },
  {
    id: 'rights',
    heading: '5. Your Rights & Privacy Contact',
    paragraphs: [
      'Depending on your jurisdiction, you have the right to access, correct, export, or request deletion of your personal information, as well as to withdraw consent for non-essential communications.',
      'To exercise privacy rights or raise a data governance question regarding any Arsh.io product or service, contact testingnewold@gmail.com.',
    ],
  },
];
