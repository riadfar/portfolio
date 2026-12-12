// Every word and number on the site. Each fact traces to cv/sources/{swe.txt,po.md,qa.md};
// see .superpowers/sdd/portfolio-plan/task-2-report.md for the line-by-line trace.
// Typography: em dash (—) for breaks in a sentence, en dash (–) for ranges, "→" only in metric values.
import type { Lens } from './lib/lens'

export type Image = { src: string; alt: string }
export type Metric = { value: string; label: string }
export type ProofItem = Metric & { lens: Lens[] }

export type AppCase = {
  id: 'albareq' | 'albareq-captain' | 'wadily-captain' | 'wadily'
  name: string
  kind: 'customer' | 'captain'
  tagline: string
  role: string
  problem: string
  solution: string
  metric: { value: string; label: string }
  stack: string[]
  shots: { src: string; alt: string }[]
  diagram?: 'socket' | 'tracking'
  stores?: { play: string; appStore: string }
}

export type ExperienceEntry = {
  org: string
  role: string
  period: string
  location?: string
  volunteer?: boolean
  points: string[]
}

export type Project = {
  name: string
  kind: string
  summary: string
  points?: string[]
  stack: string[]
  link?: string
}

export type Content = {
  person: {
    name: string
    role: string
    location: string
    availability: string
    email: string
    linkedin: string
    github: string
    photo: string
  }
  hero: {
    headline: { before: string; accent: string; after: string }
    byLens: Record<Lens, { label: string; summary: string }>
  }
  proof: ProofItem[]
  menutek: {
    name: string
    what: string
    role: string
    status: string
    org: string
    period: string
    built: string[]
    numbers: Metric[]
    stack: string[]
    privateCodebase: true
    video: { view: string; embed: string; durationLabel: string }
    stills: Image[]
  }
  appsSection: { kicker: string; title: string; intro: string }
  apps: AppCase[]
  howIWork: Record<Lens, { title: string; points: string[] }>
  experience: ExperienceEntry[]
  projects: Project[]
  skills: { group: string; items: string[] }[]
  about: { paragraphs: string[] }
  education: { degree: string; school: string; detail: string; year: string }
  languages: { name: string; level: string }[]
  cvs: { label: string; file: string; lens: Lens }[]
}

export const content: Content = {
  person: {
    name: 'Riad Al Farhan',
    role: 'Software Engineer',
    location: 'Damascus, Syria',
    availability: 'Open to remote, relocation or on-site',
    email: 'riad.alfarhan13@gmail.com',
    linkedin: 'https://www.linkedin.com/in/riad-alfarhan-007614204',
    github: 'https://github.com/riadfar',
    photo: '/img/photo.webp',
  },

  hero: {
    headline: {
      before: 'I work on delivery apps with 15K+ Google Play users — and write ',
      accent: 'the tests',
      after: ' behind them.',
    },
    byLens: {
      engineering: {
        label: 'Engineering',
        summary:
          'I build Flutter apps for two delivery services: a real-time Socket.IO driver app with a REST fallback, and background tracking that survives Xiaomi, Samsung and Huawei battery management. I lead a ~50K-line refactor to Clean Architecture and also work in full-stack TypeScript.',
      },
      product: {
        label: 'Product',
        summary:
          'On the delivery apps I take part in API and Socket.IO contract decisions and write handbooks that spell out the backend changes each feature needs. On Talix (graduation project, 5-member Scrum team) I planned sprints in Jira and helped write user stories and acceptance criteria.',
      },
      quality: {
        label: 'Quality',
        summary:
          'I have written 3,000+ automated tests across projects, from Flutter unit and Bloc tests to Playwright end-to-end. I have grown the Al Bareq suite from 94 to 1,471 passing tests during its refactor, and on Talix ran 65 black-box test cases that found 25 defects.',
      },
    },
  },

  proof: [
    { value: '15K+', label: 'Google Play users', lens: ['engineering', 'product', 'quality'] },
    { value: '94 → 1,471', label: 'passing tests in a ~50K-line legacy refactor', lens: ['engineering', 'quality'] },
    { value: '3,000+', label: 'automated tests written', lens: ['engineering', 'quality'] },
    { value: '~30 → ~110', label: 'FPS on heavy screens', lens: ['engineering'] },
    { value: '~82', label: 'SUS usability score on Talix, 18 participants', lens: ['product', 'quality'] },
    { value: '13', label: 'Scrum sprints on Talix, 5-member team', lens: ['product'] },
  ],

  menutek: {
    name: 'MenuTek',
    what: 'A multi-restaurant digital menu platform: a tablet menu that keeps working offline, a QR phone menu, restaurant and admin dashboards with a live theme editor, and the API behind them.',
    role: 'Sole engineer, from a self-written SRS to the current build.',
    status: 'In development — not yet released',
    org: 'Rightware L.L.C',
    period: 'Nov 2026 – Present',
    built: [
      'Wrote the SRS and turned it into an architecture, a phased delivery plan (Phases 0–10) with quality gates, and architecture decision records. Every PR traces back to requirement IDs.',
      'Built a tablet menu PWA that works offline, a QR phone menu, restaurant and admin dashboards with a live theme editor, and a Fastify + PostgreSQL API — ~45K lines of TypeScript in a pnpm monorepo.',
      'Gave platform admins per-restaurant feature flags, feature presets, per-user permission overrides on top of role defaults and contract end-date reminders, so the business can sell the product in plans. Every change is recorded in an audit log.',
      'Secured multi-tenant data with PostgreSQL row-level security as a second isolation layer, argon2id, CSRF protection and optional two-step sign-in.',
      'Ran an OWASP ASVS Level 2 review that found and fixed 3 defects, each covered by a test that failed before the fix.',
      'Built a review path for code from outside developers: blocks and templates made with the in-house SDK run in a sandboxed iframe behind a postMessage bridge, and must pass static rules plus Playwright runs on phone and tablet sizes, light and dark, before an admin approves them.',
      'Wrote operations runbooks for deploy, rollback, restore and secret rotation, and brought open security and product decisions to the owner for sign-off.',
    ],
    numbers: [
      { value: '~45K', label: 'lines of TypeScript' },
      { value: '37', label: 'PRs through CI' },
      { value: '1,200+', label: 'unit and integration tests' },
      { value: '51', label: 'Playwright end-to-end tests' },
      { value: '223', label: 'SDK review checks on a sample template' },
      { value: 'ASVS L2', label: 'OWASP security review, 3 defects fixed' },
    ],
    stack: ['TypeScript', 'React', 'PWA', 'Node.js (Fastify)', 'PostgreSQL', 'Playwright', 'pnpm monorepo'],
    privateCodebase: true,
    video: {
      view: 'https://drive.google.com/file/d/1XxwER19UdVnvwAERD6ZlDqYe1yUWKKLI/view?usp=sharing',
      embed: 'https://drive.google.com/file/d/1XxwER19UdVnvwAERD6ZlDqYe1yUWKKLI/preview',
      durationLabel: '2 min',
    },
    stills: [
      { src: '/img/menutek-tablet.webp', alt: 'MenuTek tablet menu showing a restaurant offers screen.' },
      { src: '/img/menutek-grid.webp', alt: 'MenuTek tablet menu showing the product grid.' },
      {
        src: '/img/menutek-dashboard.webp',
        alt: 'MenuTek web dashboard: the brand identity page, where a restaurant sets its theme next to a live preview of its menu.',
      },
      { src: '/img/menutek-phone.webp', alt: 'The MenuTek QR menu as a guest sees it on a phone.' },
    ],
  },

  appsSection: {
    kicker: 'Rightware · Mar 2026 – Present',
    title: 'On-demand delivery apps',
    intro:
      'Four Flutter apps for two delivery services: the Al Bareq and Wadily customer apps (5K+ and 10K+ Google Play users) and their two driver (Captain) apps.',
  },
  apps: [
    {
      id: 'albareq',
      name: 'Al Bareq',
      kind: 'customer',
      tagline: 'On-demand delivery app for customers: offers, store categories and stores, with 5K+ users on Google Play.',
      role: 'Lead the refactor of the customer app.',
      problem: 'A ~50K-line legacy codebase with 94 tests and 5K+ Google Play users had to move to a new architecture without breaking the features they rely on.',
      solution:
        'Leading the move to Clean Architecture with Bloc while growing the test suite from 94 to 1,471 passing tests, so existing features are protected against regressions as the code is rebuilt.',
      metric: { value: '94 → 1,471', label: 'passing tests' },
      stack: ['Flutter', 'Dart', 'Bloc', 'Clean Architecture'],
      shots: [
        {
          src: '/img/albareq-home.webp',
          alt: 'Al Bareq customer app (Arabic UI): the home screen with an offers banner, category tiles and the list of stores.',
        },
        {
          src: '/img/albareq-area.webp',
          alt: 'Al Bareq customer app (Arabic UI): the bottom sheet for choosing a delivery area.',
        },
        {
          src: '/img/albareq-skeleton.webp',
          alt: 'Al Bareq customer app (Arabic UI): skeleton placeholders shown while the home screen loads.',
        },
      ],
      stores: {
        play: 'https://play.google.com/store/apps/details?id=com.rightware.albaraq',
        appStore: 'https://apps.apple.com/app/id6764552432',
      },
    },
    {
      id: 'albareq-captain',
      name: 'Al Bareq Captain',
      kind: 'captain',
      tagline: 'Driver app for Al Bareq captains: a real-time order queue, order commands and delivery status.',
      role: 'Built it from scratch.',
      problem:
        'Orders reach captains in real time over mobile networks that drop. An order command must not be lost or applied twice, and every reconnect must authenticate again.',
      solution:
        'A Socket.IO architecture with a REST fallback. Order commands are de-duplicated and wait for an acknowledgement with a timeout, and every reconnect uses a fresh auth token. Covered by 399 automated tests.',
      metric: { value: '399', label: 'automated tests' },
      stack: ['Flutter', 'Dart', 'Socket.IO', 'REST'],
      shots: [
        {
          src: '/img/captain-queue.webp',
          alt: 'Al Bareq Captain app (Arabic UI): the current-orders screen with an empty queue and the switch a captain uses to go online or offline.',
        },
        {
          src: '/img/captain-order.webp',
          alt: 'Al Bareq Captain app (Arabic UI): a processed test order with the store, the amount to collect from the customer, the amount to pay the store, and a status timeline from confirmed to on the way to delivered.',
        },
        {
          src: '/img/captain-profile.webp',
          alt: 'Al Bareq Captain app (Arabic UI): the account screen with Arabic and English, light and dark switches, the order alert sound, delivery fees and an export of error logs.',
        },
      ],
      diagram: 'socket',
    },
    {
      id: 'wadily-captain',
      name: 'Wadily Captain',
      kind: 'captain',
      tagline: "Driver app for Wadily, distributed as an APK, that tracks the captain's location in the background.",
      role: 'Re-engineered background location tracking.',
      problem:
        'Xiaomi, Samsung and Huawei phones manage battery aggressively and kill background work. Location tracking has to keep running anyway.',
      solution:
        'A multi-process tracking engine, a patched background-service plugin with an AlarmManager watchdog, and sync policies covered by 332 unit tests.',
      metric: { value: '332', label: 'unit tests for sync policies' },
      stack: ['Flutter', 'Android services', 'AlarmManager'],
      shots: [],
      diagram: 'tracking',
    },
    {
      id: 'wadily',
      name: 'Wadily',
      kind: 'customer',
      tagline: 'On-demand delivery app for customers: stores, restaurants and courier services, with 10K+ users on Google Play.',
      role: 'Contributor on the rebuild: UI/UX improvements and continuous QA testing.',
      problem: 'A rebuild of an app with 10K+ Google Play users, on its way to a new release.',
      solution: 'Contribute UI/UX improvements to the new app and test it continuously ahead of the release.',
      metric: { value: '10K+', label: 'Google Play users' },
      stack: ['Flutter', 'UI/UX', 'Release QA'],
      shots: [
        {
          src: '/img/wadily-home.webp',
          alt: 'Wadily customer app (Arabic UI): the home screen with search, store categories and delivery services such as a motorbike courier with its price and time.',
        },
        {
          src: '/img/wadily-stores.webp',
          alt: 'Wadily customer app (Arabic UI): the stores screen with the delivery area, categories, restaurants and the most visited stores.',
        },
        {
          src: '/img/wadily-orders.webp',
          alt: 'Wadily customer app (Arabic UI): the my-orders screen with filters by order status.',
        },
        {
          src: '/img/wadily-tip.webp',
          alt: 'Wadily customer app (Arabic UI): an onboarding tooltip that points out a control on first use.',
        },
      ],
      stores: {
        play: 'https://play.google.com/store/apps/details?id=com.rightware.wadily',
        appStore: 'https://apps.apple.com/app/id6444742636',
      },
    },
  ],

  howIWork: {
    engineering: {
      title: 'Build the whole thing',
      points: [
        'Built MenuTek alone: an offline tablet PWA, a QR menu, two dashboards and a Fastify + PostgreSQL API.',
        'Built a real-time Socket.IO driver app with a REST fallback, de-duplicated order commands and ack timeouts.',
        'Wrote native Android foreground services, controlled through MethodChannels, so new-order alerts ring even when the app is killed.',
        'Profiled heavy Flutter screens in DevTools and took them from ~30 to ~110 FPS with RepaintBoundary isolation and optimized image decoding.',
        'Secured release builds with R8, Dart obfuscation and privacy-safe Crashlytics reporting.',
      ],
    },
    product: {
      title: 'Start from the requirement',
      points: [
        'Wrote the MenuTek SRS, then the architecture, a phased plan (Phases 0–10) with quality gates, and decision records. Every PR traces back to requirement IDs.',
        'Designed admin controls that let the business sell MenuTek in plans: feature flags, presets, permission overrides and contract end-date reminders.',
        'Take part in API and Socket.IO contract decisions, and write handbooks that tell the backend team exactly which changes each feature needs.',
        'Wrote runbooks for deploy, rollback, restore and secret rotation, and took open security and product decisions to the owner for sign-off.',
        'On Talix (5-member Scrum team, 13 sprints), used Jira throughout, planned several sprints and helped write user stories and acceptance criteria.',
      ],
    },
    quality: {
      title: 'Prove it with tests',
      points: [
        'Wrote 3,000+ automated tests across projects: unit, Bloc, widget, integration and Playwright end-to-end.',
        'Every MenuTek PR passes 1,200+ unit and integration tests, 51 end-to-end tests and visual regression checks in CI.',
        'Ran an OWASP ASVS Level 2 review on MenuTek: 3 defects found, each fixed with a test that failed first.',
        'On Talix, designed 65 black-box test cases over 9 modules and tracked 25 defects until 23 (92%) were fixed.',
        'Ran usability testing with 18 participants: SUS ~82, with every participant above the 68 benchmark.',
      ],
    },
  },

  experience: [
    {
      org: 'Rightware L.L.C',
      role: 'Mobile Engineer (Flutter & Android Native)',
      period: 'Mar 2026 – Present',
      points: [
        'Lead the refactor of the Al Bareq customer app (5K+ Google Play users) from a ~50K-line legacy codebase to Clean Architecture with Bloc; tests grew from 94 to 1,471.',
        'Built the Al Bareq Captain driver app from scratch on Socket.IO with a REST fallback, covered by 399 automated tests.',
        'Re-engineered Wadily Captain background tracking to survive OEM battery management on Xiaomi, Samsung and Huawei (332 tests).',
        'Raised frame rates on heavy screens from ~30 to ~110 FPS; built native Android foreground services for new-order alerts.',
        'Contribute UI/UX improvements and continuous QA testing to the Wadily customer app rebuild (10K+ Google Play users).',
        'Take part in API and Socket.IO contract decisions and write technical handbooks for the backend team.',
        'Sole engineer of MenuTek, a multi-restaurant digital menu platform, in development (Nov 2026 – Present).',
      ],
    },
    {
      org: 'AYAS',
      role: 'Flutter Developer',
      period: 'May 2025 – Dec 2025',
      points: ['Delivered 2 production Flutter apps, one for a client and one in-house, and designed the UI for 2 company websites.'],
    },
    {
      org: 'Point & Misbar',
      role: 'Flutter Developer',
      period: 'Jun 2024 – Apr 2025',
      points: [
        'Refactored an existing app to Clean Architecture with Bloc, reducing code duplication by ~30%.',
        'Resolved 10+ UI performance issues with Flutter DevTools, cutting average screen load time by ~25%.',
      ],
    },
    {
      org: 'Technical Office, Faculty of IT Engineering, Damascus University',
      role: 'Technical Office Volunteer',
      period: 'Oct 2023 – Aug 2025',
      volunteer: true,
      points: [
        'Helped 1,500+ students install and configure development environments and tools.',
        'Provided students with course materials and learning resources.',
      ],
    },
    {
      org: 'Saed Initiative',
      role: 'Volunteer',
      period: 'Ramadan 2022 – 2024',
      volunteer: true,
      points: ['Packed and distributed food baskets and handled logistics during the annual Ramadan campaigns.'],
    },
  ],

  projects: [
    {
      name: 'Talix',
      kind: 'Graduation project, 2026',
      summary:
        'An AI-powered platform for the software project lifecycle: generative AI runs requirements interviews by text and voice, writes proposal documents and turns them into structured backlogs. UI/UX designer and QA engineer in a 5-member Scrum team, 13 sprints.',
      points: [
        'Designed the UI/UX and design system: centralized design tokens, light and dark themes.',
        'System Usability Scale score of ~82 across 18 participants, every one above the 68 industry benchmark.',
        'Designed and executed 65 black-box test cases across 9 functional modules, finding 25 defects (including concurrency and file-upload security issues); 23 of them (92%) were fixed.',
      ],
      stack: ['.NET', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Gemini'],
    },
    {
      name: 'Horizon Bank',
      kind: 'Flutter banking app',
      summary: 'A banking app built around a secure, boilerplate-free network layer.',
      points: [
        'Facade and Chain-of-Responsibility network layer over one Dio client with global interceptors for token injection, validation and error translation.',
        'Auth tokens in Secure Storage, JWT claim parsing for role-based access control, and biometric sign-in.',
      ],
      stack: ['Flutter', 'Cubit', 'Dio'],
    },
    {
      name: 'Zaker',
      kind: 'Educational quiz app',
      summary:
        'A quiz app for the Syrian high-school curriculum: quizzes generated by subject, question count, type and lecture, instant grading, and locally cached history and performance tracking.',
      stack: ['Flutter'],
    },
    {
      name: 'Minesweeper',
      kind: 'Flutter game',
      summary:
        'Multiple difficulty levels, undo and redo with the Memento pattern, saved game state in Hive, and a Singleton game controller that follows the Open/Closed Principle.',
      stack: ['Flutter', 'Hive'],
      link: 'https://github.com/riadfar/minesweeper',
    },
  ],

  skills: [
    {
      group: 'Web & Backend',
      items: [
        'TypeScript',
        'JavaScript',
        'React',
        'Vite (PWA)',
        'Node.js (Fastify)',
        'PostgreSQL (row-level security)',
        'Drizzle ORM',
        'Zod',
        'REST API design',
        'pnpm monorepos',
      ],
    },
    {
      group: 'Mobile',
      items: [
        'Flutter',
        'Dart',
        'Android (Kotlin, Java)',
        'Platform Channels',
        'Foreground & Background Services',
        'Location Tracking',
        'Socket.IO (WebSockets)',
        'Dio',
        'Hive',
        'Flutter Secure Storage',
        'Freezed',
        'Firebase (FCM, Crashlytics)',
        'Google Maps',
      ],
    },
    {
      group: 'Architecture',
      items: [
        'Clean Architecture',
        'Bloc',
        'Cubit',
        'Repository Pattern',
        'Dependency Injection',
        'SOLID',
        'Design Patterns',
        'Multi-Tenant Access Control',
        'JWT Authentication',
      ],
    },
    {
      group: 'Testing & Quality',
      items: [
        'Unit, Bloc & Widget Testing (bloc_test, mocktail)',
        'Integration Testing',
        'Playwright End-to-End & Visual Regression',
        'CI Quality Gates',
        'Test Case Design',
        'Black-Box Testing',
        'Regression Testing',
        'Defect Tracking & Verification',
        'Usability Testing (SUS)',
        'Security Review (OWASP ASVS Level 2)',
        'Release QA',
      ],
    },
    {
      group: 'Product & Delivery',
      items: [
        'Agile',
        'Scrum',
        'Kanban',
        'Sprint Planning',
        'Software Requirements Specification (SRS)',
        'Requirements & Technical Specifications',
        'Architecture Decision Records',
        'User Stories & Acceptance Criteria',
        'Release Runbooks',
      ],
    },
    {
      group: 'Tools',
      items: ['Git', 'GitHub', 'GitLab', 'Jira', 'Figma', 'Flutter DevTools', 'Linear (basic)', 'ClickUp (basic)'],
    },
  ],

  // swe.txt:10–14, po.md:6, qa.md:6.
  about: {
    paragraphs: [
      'I am a software engineer with 2+ years of building and shipping production software. At Rightware I work on four Flutter delivery apps for customers and drivers; the two customer apps have 15K+ combined Google Play users. I am also the sole engineer of MenuTek, a multi-restaurant digital menu platform that is still in development.',
      'I work at the boundary between mobile, backend and business: I take part in API and Socket.IO design decisions, write handbooks that spell out what the backend needs to change, and bring ideas to product discussions. Tests are part of how I build — 3,000+ written across projects. I work in Scrum teams with Jira and am comfortable working on my own in remote teams.',
    ],
  },

  education: {
    degree: 'B.Sc. in Information Technology Engineering',
    school: 'Damascus University',
    detail: 'Faculty of Information Technology Engineering — Software Engineering & Information Systems',
    year: '2026',
  },

  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'B2 (Upper Intermediate)' },
  ],

  cvs: [
    { label: 'Software Engineer', file: '/cv/Riad_Al_Farhan_Software_Engineer.pdf', lens: 'engineering' },
    { label: 'Technical Product Owner', file: '/cv/Riad_Al_Farhan_Technical_Product_Owner.pdf', lens: 'product' },
    { label: 'QA Engineer', file: '/cv/Riad_Al_Farhan_QA_Engineer.pdf', lens: 'quality' },
  ],
}
