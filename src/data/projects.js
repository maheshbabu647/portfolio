export const PROFILE = {
  name: 'G Mahesh Babu',
  shortName: 'Mahesh Babu',
  role: 'Data Analyst',
  degree: 'MSc Data Science',
  location: 'Tanuku, IN',
  hometown: 'Tanuku, Andhra Pradesh',
  email: 'gmaheshbabu325@gmail.com',
  phone: '+91 9390752961',
  github: 'https://github.com/maheshbabu647',
  linkedin: 'https://www.linkedin.com/in/mahesh-babu-53030b267/',
  careerforge: 'https://careerforge.pro',
};

export const PROJECTS = [
  {
    id: 'careerforge',
    tabLabel: '01 · CareerForge',
    title: 'CareerForge — Free AI Career Platform',
    liveUrl: 'https://careerforge.pro',
    liveLabel: 'careerforge.pro ↗',
    stackUsed: [
      { tool: 'Google Analytics & Search Console', how: 'Tracked 2.3K+ active users, 38K views & organic clicks' },
      { tool: 'React, Node.js & MongoDB', how: 'Built the dynamic A4 resume editor & user workflows' },
      { tool: 'Docker & Google Cloud Run', how: 'Deployed & hosted for free using GCP credits' },
      { tool: 'Vertex AI (Gemini)', how: 'Powered ATS resume scoring & cover letter generation' },
    ],
    chapters: [
      {
        tag: '01 · The Spark',
        title: 'Every resume builder hit a paywall.',
        desc: 'While applying for internships in late 2024, formatting in Google Docs was painful and every online builder asked for payment. I built CareerForge on Google Cloud credits to keep it genuinely free—never to make a fortune, just something useful to contribute.',
        stat: '₹0',
        statLabel: 'Cost to job seekers · still free',
        visual: {
          type: 'comparison',
          items: [
            { label: 'Google Docs', note: 'Manual spacing breaks on every edit', tone: 'muted' },
            { label: 'Online Builders', note: 'Locked behind paywalls at export', tone: 'rose' },
            { label: 'CareerForge', note: 'Free on GCP credits, built to help', tone: 'emerald' },
          ],
        },
      },
      {
        tag: '02 · The Breakthrough',
        title: 'Cracking dynamic templates from static HTML.',
        desc: 'Early templates were rigid HTML/CSS—users couldn’t reorder sections, swap fonts, or adjust spacing. I stepped back, redesigned a dynamic layout engine, and shipped a live A4 editor with real-time styling.',
        stat: '200+',
        statLabel: 'Resumes created on the editor',
        visual: {
          type: 'image',
          src: '/images/cf-editor.jpg',
          alt: 'CareerForge dynamic resume editor with live A4 preview, font, and spacing controls',
          caption: 'Live Dynamic Editor · Click to zoom',
        },
      },
      {
        tag: '03 · Launch & Data',
        title: '1-on-1 LinkedIn outreach + live GA4 tracking.',
        desc: 'I deployed on Cloud Run, wired up Google Analytics & Search Console, and reached out directly to job seekers commenting "Interested" on LinkedIn posts to gather honest feedback and watch real usage.',
        stat: '2.3K+',
        statLabel: 'Active users · 38K views · 64K events',
        visual: {
          type: 'image',
          src: '/images/cf-ga4.png',
          alt: 'Google Analytics snapshot showing 2.3k active users, 2.4k new users, 64k events, and 38k views',
          caption: 'Google Analytics (Nov 2024 – Nov 2026) · Click to zoom',
        },
      },
      {
        tag: '04 · Still Growing',
        title: 'From resume tool to AI & Job Suggestions.',
        desc: 'Whenever I get free time, I improve it—adding AI ATS scoring, cover letters, and curated Job Suggestions. People still discover and use it organically every week.',
        stat: '165+',
        statLabel: 'Signed-up users organically',
        visual: {
          type: 'image',
          src: '/images/cf-jobs.jpg',
          alt: 'CareerForge Jobs dashboard showing recommended jobs, filters, and ATS Score & Tailor',
          caption: 'Job Suggestions & AI Tailor · Click to zoom',
        },
      },
    ],
  },
  {
    id: 'olist',
    tabLabel: '02 · Olist E-Commerce',
    title: 'Olist E-Commerce Performance & Retention',
    liveUrl: 'https://github.com/maheshbabu647/olist-ecommerce-analytics',
    liveLabel: 'GitHub Repo ↗',
    stackUsed: [
      { tool: 'Python (Pandas, NumPy)', how: 'Profiled 13 data issues, deduplicated reviews & normalized 19,015 ZIPs' },
      { tool: 'PostgreSQL & SQL Analysis', how: 'Modeled 9-table olist_db & ran business queries on sales & retention' },
      { tool: 'SQL Summary Views', how: 'Created 4 analytical views powering the Power BI dashboards' },
      { tool: 'Power BI', how: 'Built a 2-page interactive dashboard on revenue & repeat buyers' },
    ],
    chapters: [
      {
        tag: '01 · Exploring the Mess',
        title: 'Profiled 9 raw CSVs and uncovered 13 data issues.',
        desc: 'Before making any charts on ~99,441 orders (2016–2018), I audited every table in Python—finding 551 duplicate reviews, 261,831 duplicate GPS rows, 31 out-of-Brazil coordinates, and invalid R$0.00 payment lines.',
        stat: '13 Issues',
        statLabel: 'Uncovered across 9 raw CSVs',
        visual: {
          type: 'audit',
          rows: [
            { file: 'geolocation.csv', issue: '261,831 dupes · 31 bad coords', tone: 'amber' },
            { file: 'order_reviews.csv', issue: '551 duplicate order reviews', tone: 'rose' },
            { file: 'payments & products', issue: '9 R$0.00 rows · 4 zero-gram items', tone: 'slate' },
          ],
        },
      },
      {
        tag: '02 · Cleaning Truthfully',
        title: 'Fixed anomalies without distorting revenue.',
        desc: 'Flagged minor timestamp gaps instead of dropping orders, kept only the latest review per order_id so joins wouldn’t double-count sales, imputed 0g weights to median (1250g), and built 19,015 clean ZIP medians.',
        stat: '19,015',
        statLabel: 'Clean Brazilian ZIP prefixes',
        visual: {
          type: 'code',
          title: 'data_preprocessing · Integrity Rules',
          lines: [
            { k: 'reviews (1:1 per order_id)', v: '-551 dupes', color: 'emerald' },
            { k: 'geo_median (Brazil bounds)', v: '19,015 ZIPs', color: 'sky' },
            { k: 'zero_weight_impute', v: 'median 1250g', color: 'emerald' },
            { k: 'timestamp_gaps', v: 'flagged, kept ✓', color: 'emerald' },
          ],
        },
      },
      {
        tag: '03 · SQL Sales Analysis',
        title: 'PostgreSQL queries proved new buyers drove R$13.22M.',
        desc: 'Designed a 9-table PostgreSQL warehouse (olist_db) and ran business SQL analysis: delivered sales hit R$13.22M across 96K orders while AOV stayed flat (R$137.04) and orders/customer stayed ~1.0—proving growth came from new customer acquisition.',
        stat: 'R$13.22M',
        statLabel: 'Delivered sales · R$137.04 flat AOV',
        visual: {
          type: 'image',
          src: '/images/olist-pbi-sales.jpg',
          alt: 'Power BI Sales Performance dashboard connected to PostgreSQL showing R$13.22M sales, 96K orders, R$137.04 AOV, and 93K unique customers',
          caption: 'Power BI · Sales Performance (PostgreSQL) · Click to zoom',
        },
      },
      {
        tag: '04 · Retention Insight',
        title: '97% of buyers ordered once and never returned.',
        desc: 'Analyzed repeat behaviour in PostgreSQL using customer_unique_id and connected 4 SQL views to Power BI. Out of 93,358 unique buyers, 91K ordered once and only 2,801 (3.00%) returned—pinpointing retention as the key growth lever.',
        stat: '3.00%',
        statLabel: 'Repeat buyers (2,801 of 93,358)',
        visual: {
          type: 'image',
          src: '/images/olist-pbi-retention.png',
          alt: 'Power BI Customer Behaviour dashboard showing 93K unique customers, 91K one-time buyers, 2,801 repeat buyers, and 3.00% repeat rate',
          caption: 'Power BI · Customer Retention (3.00% Repeat) · Click to zoom',
        },
      },
    ],
  },
];

export const TECH_STACK = [
  {
    group: 'Data Analysis & BI',
    highlight: true,
    items: ['SQL', 'Python (Pandas, NumPy)', 'Power BI', 'Excel', 'Data Cleaning', 'EDA', 'Data Modeling'],
  },
  {
    group: 'Databases',
    highlight: false,
    items: ['PostgreSQL', 'MongoDB'],
  },
  {
    group: 'Product & Web',
    highlight: false,
    items: ['Google Analytics', 'Search Console', 'React.js', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    group: 'Cloud & Tools',
    highlight: false,
    items: ['Git & GitHub', 'Docker', 'Google Cloud (GCP)', 'Vercel'],
  },
];

export const EDUCATION = [
  {
    degree: 'MSc Data Science',
    school: 'GITAM University, Visakhapatnam',
    period: '2024 – 2026',
    score: 'CGPA 8.2 / 10',
  },
  {
    degree: 'BSc Computer Science',
    school: 'Sree Maruthi Degree College, Tanuku',
    period: '2020 – 2023',
    score: 'CGPA 6.67 / 10',
  },
];

export const ACTIVITIES = [
  {
    title: 'AI & ML Workshop + 24-Hour Hackathon',
    org: 'TechXcelerate, Launchpad E-Cell · BITS Hyderabad',
    date: 'March 2025',
    detail: 'Collaborated on rapid problem-solving and data-driven prototyping under strict 24-hour constraints.',
  },
];

export const CERTIFICATIONS = [
  { name: 'Data Structures and Algorithms (DSA)', issuer: 'Udemy' },
  { name: 'Full Stack Web Development', issuer: 'Udemy' },
];
