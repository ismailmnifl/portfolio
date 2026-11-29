export const portfolioData = {
  profile: {
    brandName: "Ismail Mnifil",
    role: "Full Stack JavaScript Developer & IT Consultant",
    email: "ismailmnifil.dev@gmail.com",
    phone: "+212 6 37 27 ** **",
    availability: "Available for New Contracts",
    location: "Morocco • Global Remotely (GMT+1)",
    socials: [
      { label: "GitHub", href: "https://github.com/ismailmnifl" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/ismail-mnifil-pro/",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/ismail_mnifil/",
      },
    ],
  },

  hero: {
    headlineStart: "I build",
    headlineAccent: "scalable",
    headlineEnd: "digital systems",
    subheadline:
      "Full-Stack JavaScript developer & IT consultant building complete software products from database schema to user interface—spanning SPAs & SSR, GraphQL & REST APIs, Electron desktop tools, offline-first PWAs, and real-time P2P systems.",
    ctaLabel: "Let's talk",
    secondaryLabel: "View projects",
    coreStackShort: "React • Vue.js • Node.js • Electron",
    stats: [
      { value: "24+", label: "Projects Shipped" },
      { value: "< 24h", label: "Response Time" },
      { value: "100%", label: "Client Success" },
    ],
  },

  services: [
    {
      id: "fullstack-platforms",
      title: "Web, Desktop & Mobile Engineering",
      description:
        "I build high-speed Single-Page Applications (SPAs) and Server-Side Rendered (SSR) apps with React and Vue.js, native-feeling Windows desktop tools with Electron.js, and offline-first iOS / Android PWAs.",
      tags: [
        "JavaScript ES2026",
        "React",
        "Vue.js",
        "Electron.js",
        "Offline PWAs",
      ],
      variant: "violet",
    },
    {
      id: "backend-architecture",
      title: "Backend, Databases & IT Consulting",
      description:
        "From GraphQL & REST APIs in Node.js, Express, PHP & Laravel to real-time WebSockets/WebRTC and MongoDB, MySQL & SQLite data modeling—plus digital transformation strategy, payment APIs, and Cloudflare Edge deployments.",
      tags: [
        "Node.js / Express",
        "GraphQL & REST",
        "PHP / Laravel",
        "MongoDB / MySQL / SQLite",
        "Cloudflare Edge",
      ],
      variant: "magenta",
    },
  ],

  projects: [
    {
      id: "airbridge",
      kicker: "CROSS-PLATFORM P2P • ELECTRON + PWA",
      title: "AirBridge",
      description:
        "Zero-cloud, DTLS-encrypted P2P photo, 4K video, music, and movie sharing between iPhone, Android, and Windows PC. Built with WebRTC DataChannels, OPFS flash-storage streaming, a Windows Electron app, and a Cloudflare Durable Object signaling room.",
      tags: [
        "Electron.js",
        "WebRTC DataChannels",
        "OPFS Streaming",
        "Cloudflare Workers",
      ],
      liveUrl: "https://airbridge-p2p.pages.dev",
      repoUrl: "https://github.com/ismailmnifl",
      endpointPath: "airbridge-p2p.pages.dev",
      metrics: "Zero-Cloud 4K P2P",
      theme: "light",
    },
    {
      id: "docpress",
      kicker: "CLIENT-SIDE DOCUMENT PWA • ZERO SERVER",
      title: "DocPress",
      description:
        "Privacy-first Progressive Web App that builds and processes PDF documents directly in the browser from JPEG images and scans with binary byte-level PDF assembly—running 100% client-side on Cloudflare Workers Static Assets.",
      tags: [
        "JavaScript ES2026",
        "Binary PDF Engine",
        "Service Worker",
        "Cloudflare Edge",
      ],
      liveUrl: "https://docpress-pwa.ismailmnifil.workers.dev",
      repoUrl: "https://github.com/ismailmnifl",
      endpointPath: "docpress-pwa.ismailmnifil.workers.dev",
      metrics: "100% Client-Side PDF",
      theme: "dark",
    },
    {
      id: "charcoal",
      kicker: "OFFLINE-FIRST AUDIO PWA • ZERO DEPENDENCIES",
      title: "Charcoal Music Player",
      description:
        "Minimalist offline-first PWA music player built with zero external dependencies. Features IndexedDB local audio storage, a custom pure-JS ID3v1/ID3v2 tag & artwork parser, iTunes/Deezer cover search, and native lock-screen Media Session controls.",
      tags: [
        "IndexedDB",
        "Custom ID3 Parser",
        "Media Session API",
        "Offline PWA",
      ],
      liveUrl: "https://charcoalmusic.ismailmnifil.workers.dev",
      repoUrl: "https://github.com/ismailmnifl/charcoal-music-player",
      endpointPath: "charcoalmusic.ismailmnifil.workers.dev",
      metrics: "0 Dependencies • Offline",
      theme: "light",
    },
    {
      id: "flowbudget",
      kicker: "PRIVACY-FIRST FINANCE PWA • LOCAL STORAGE",
      title: "FlowBudget",
      description:
        "Minimalist personal finance & expense tracker PWA stored 100% locally on your device. Includes a hashed 4-digit PIN lock, public balance blur toggle, recurring fixed obligations, split expenses, IOUs, Moroccan bank icons, and Base64 backups.",
      tags: [
        "Zero Dependencies",
        "PIN & Privacy Blur",
        "Offline PWA",
        "Light & Dark Mode",
      ],
      liveUrl: "https://flowbudget.ismailmnifil.workers.dev",
      repoUrl: "https://github.com/ismailmnifl",
      endpointPath: "flowbudget.ismailmnifil.workers.dev",
      metrics: "100% Local Privacy",
      theme: "dark",
    },
  ],

  workExperience: [
    {
      id: "secure-exchange",
      role: "Web Specialist & IT Consultant",
      company: "Secure Exchange",
      sector: "International Sector • Canada",
      location: "Canada (Remote / Multinational)",
      period: "2024 – Present",
      current: true,
      description:
        "Consult and build high-performance web systems and client interfaces for a high-growth Canadian enterprise, upholding strict global safety and responsiveness standards.",
      highlights: [
        "Created high-security web portals reducing client setup friction by 35%",
        "Designed pixel-perfect client dashboards with modern tech stacks",
        "Coordinated across global teams to build scalable enterprise apps",
      ],
      theme: "dark",
    },
    {
      id: "tnl-solutions",
      role: "Full-Stack Developer",
      company: "TNL Solutions",
      sector: "Local Market • Subsidiary of Inwi Telecom",
      location: "Morocco (Telecom Operations)",
      period: "2022 – 2024",
      current: false,
      description:
        "Engineered critical digital transformation systems and backend-to-frontend pipelines for TNL Solutions, a top-tier subsidiary executing operations for Inwi Telecom.",
      highlights: [
        "Built fast-performance customer systems managing high daily transaction rates",
        "Integrated core telecom microservices with mobile-responsive layouts",
        "Leveraged in-depth understanding of the local Moroccan tech consumer market",
      ],
      theme: "violet",
    },
    {
      id: "public-private-sector",
      role: "Independent IT Consultant",
      company: "Public & Private Sector Integrations",
      sector: "Local Market Sector • Morocco",
      location: "Morocco",
      period: "2020 – 2022",
      current: false,
      description:
        "Provided strategic digitalization audits and built customized digital solutions for Moroccan governmental offices and prominent private businesses.",
      highlights: [
        "Shifted traditional operations cleanly to cloud records and secure online portals",
        "Delivered 15+ custom-designed web pages, inventory engines, and database systems",
        "Configured payment processing setups and digital application pipelines",
      ],
      theme: "light",
    },
  ],

  techEcosystem: [
    {
      id: "frontend",
      layer: "Frontend & UI",
      tag: "Layer 01",
      summary:
        "High-speed interactive SPAs, Server-Side Rendered (SSR) web apps, and accessible responsive interfaces.",
      proficiency: 95,
      items: [
        { name: "JavaScript", detail: "ES2026" },
        { name: "React", detail: "SPAs & SSR" },
        { name: "Vue.js", detail: "Frontend" },
        { name: "HTML5 & CSS3", detail: "Responsive" },
        { name: "Tailwind CSS", detail: "Design Systems" },
      ],
      theme: "dark",
    },
    {
      id: "backend",
      layer: "Backend & APIs",
      tag: "Layer 02",
      summary:
        "RESTful & schema-driven GraphQL APIs, authentication, real-time WebSockets, and WebRTC signaling.",
      proficiency: 90,
      items: [
        { name: "Node.js", detail: "Runtime" },
        { name: "Express", detail: "REST APIs" },
        { name: "GraphQL", detail: "Schema APIs" },
        { name: "PHP & Laravel", detail: "Backend" },
        { name: "WebSockets & WebRTC", detail: "Real-Time P2P" },
      ],
      theme: "violet",
    },
    {
      id: "platforms",
      layer: "Desktop & Mobile",
      tag: "Layer 03",
      summary:
        "Native-feeling Windows desktop tools, cross-platform mobile apps, and offline-first standalone PWAs.",
      proficiency: 88,
      items: [
        { name: "Electron.js", detail: "Windows Apps" },
        { name: "iOS & Android", detail: "Mobile Apps" },
        { name: "Standalone PWAs", detail: "Offline-First" },
        { name: "OPFS Streaming", detail: "Flash Storage" },
      ],
      theme: "light",
    },
    {
      id: "databases",
      layer: "Database Systems & Edge",
      tag: "Layer 04",
      summary:
        "Relational & NoSQL schema design, query optimization, embedded storage, and global Cloudflare Edge deployments.",
      proficiency: 90,
      items: [
        { name: "MongoDB", detail: "NoSQL" },
        { name: "MySQL", detail: "Relational" },
        { name: "SQLite", detail: "Embedded" },
        { name: "Cloudflare", detail: "Workers & Pages" },
      ],
      theme: "dark-alt",
    },
  ],

  footer: {
    headlineStart: "Interested in working",
    headlineAccent: "together?",
    copyright: "All Rights Reserved. Engineered with React & JavaScript.",
  },
};