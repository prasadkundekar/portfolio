// status: 'code' = seen in source; 'unit' = covered by a passing unit-test run; 'tested' = confirmed in the running app.
// 'code' features are never published.
const f = (label, status = 'code') => ({ label, status })
export const projects = [
  {
    slug: 'taskflow',
    index: '01',
    name: 'TaskFlow',
    category: '01 / Productivity / Web App',
    description:
      'A browser-based task workspace bringing planning, dashboard analytics, and undo together. Multi-tab sync keeps work consistent across open tabs.',
    displayTags: ['Task management', 'Dashboard analytics', 'Multi-tab sync', 'Undo'],
    figureLabel: 'FIG. 01 / INTERFACE MOCKUP',
    figureTag: 'WORKSPACE',
    frameTone: 'taskflow',
    mockupAlt: 'Illustrative TaskFlow workspace interface mockup showing task overview and weekday activity.',
    mockup: null, // Replace with imported image or public path to use a real screenshot.
    repo: 'https://github.com/prasadkundekar/TaskFlow',
    demo: null,
    caseStudy: true,
    stack: ['HTML', 'CSS', 'JavaScript ES modules', 'PHP', 'LocalStorage', 'Web Locks API'],
    testing: ['Playwright', 'axe-core'],
    screenshots: [], // Add { src, alt, caption } entries here when real screenshots are ready.
    caseStudyContent: {
      eyebrow: 'Case Study 01 / Productivity',
      tagline: 'A task workspace that stays in sync.',
      summary:
        'A browser-based productivity and task-management application combining planning, views, themes, dashboard analytics, and multi-tab synchronization.',
      topics: ['Web application', 'Task management'],
      problem: {
        label: '01 / Problem',
        title: 'Fragmented task state',
        body: 'When tasks are updated across multiple browser tabs, one view can fall out of sync with another. Separating task tracking from activity summaries also adds friction to daily planning.',
      },
      solution: {
        label: '02 / Solution',
        title: 'One shared workspace',
        body: 'TaskFlow brings task management, multiple views, themes, and dashboard analytics together in the browser. LocalStorage persists state locally, while the Web Locks API coordinates updates across open tabs.',
      },
      flow: [
        { step: '01 / Input', title: 'Browser workspace', body: 'Manage tasks, views, and themes.' },
        { step: '02 / Sync', title: 'Tab coordination', body: 'Coordinate updates with the Web Locks API.' },
        { step: '03 / Storage', title: 'Local persistence', body: 'Store task state in LocalStorage.' },
        { step: '04 / View', title: 'Analytics', body: 'Summarize task status in the dashboard.' },
      ],
      stackGroups: [
        { label: 'Frontend & modules', value: 'HTML, CSS, JavaScript ES modules' },
        { label: 'Server runtime', value: 'PHP' },
        { label: 'Storage & tab sync', value: 'LocalStorage, Web Locks API' },
      ],
      screenshotSlots: [
        { label: 'Screenshot slot 01', caption: 'Workspace & task views (add real capture)' },
        { label: 'Screenshot slot 02', caption: 'Dashboard analytics & themes (add real capture)' },
      ],
    },
    features: [
      { ...f('Task management', 'unit'), detail: 'Create, update, complete, reopen, and delete tasks in the workspace.' },
      { ...f('Multiple task views & themes', 'code'), detail: 'Switch between task views and theme options.' },
      { ...f('Dashboard analytics', 'unit'), detail: 'Review task status and activity alongside the task list.' },
      { ...f('Multi-tab synchronization', 'unit'), detail: 'Keep open browser tabs aligned using the Web Locks API.' },
      { ...f('Undo', 'unit'), detail: 'Undo completing, reopening or deleting a task while its notification is showing.' },
    ],
  },
  {
    slug: 'documind',
    index: '02',
    name: 'DocuMind AI',
    category: '02 / AI / Document Intelligence',
    description:
      'A document-intelligence app for asking questions about uploaded material and tracing answers back to relevant passages.',
    displayTags: ['React', 'Spring Boot', 'FastAPI', 'PostgreSQL', 'pgvector'],
    figureLabel: 'FIG. 02 / INTERFACE MOCKUP',
    figureTag: 'DOCUMENT Q&A',
    frameTone: 'documind',
    mockupAlt: 'Illustrative DocuMind AI interface mockup showing a source document beside a cited Q&A conversation.',
    mockup: null,
    repo: null,
    demo: null,
    caseStudy: true,
    caseStudyLabel: 'View project brief',
    status: 'In development',
    stack: ['React', 'Spring Boot', 'FastAPI', 'PostgreSQL', 'pgvector'],
    testing: [],
    screenshots: [],
    caseStudyContent: {
      eyebrow: 'Case Study 02 / AI Document Intelligence',
      tagline: 'Ask questions. Trace answers to sources.',
      summary:
        'An in-development document-intelligence platform focused on uploading material and answering questions with traceable source passages. Features and implementation details are still evolving.',
      topics: ['AI application', 'In development'],
      statusNote: 'This project is currently in active development. No finished benchmarks, accuracy claims, or live demo links are published.',
      problem: {
        label: '01 / Problem',
        title: 'Unverifiable document answers',
        body: 'Working across long PDFs and reference documents makes it slow to locate relevant passages. Answers without clear source references are difficult to verify in context.',
      },
      solution: {
        label: '02 / Planned approach',
        title: 'Citation-oriented retrieval',
        body: 'DocuMind AI pairs a React interface with Spring Boot and FastAPI services backed by PostgreSQL and pgvector, designed to retrieve matching passages alongside generated answers.',
      },
      flow: [
        { step: '01 / Ingest', title: 'Document upload', body: 'Accept reference documents for processing.' },
        { step: '02 / Index', title: 'Vector storage', body: 'Store embeddings in PostgreSQL with pgvector.' },
        { step: '03 / Retrieve', title: 'Passage search', body: 'Match relevant excerpts via FastAPI.' },
        { step: '04 / Respond', title: 'Cited answers', body: 'Surface responses with source context in React.' },
      ],
      stackGroups: [
        { label: 'Frontend', value: 'React' },
        { label: 'Backend services', value: 'Spring Boot, FastAPI' },
        { label: 'Database & vectors', value: 'PostgreSQL, pgvector' },
      ],
      screenshotSlots: [
        { label: 'Screenshot slot 01', caption: 'Document library & viewer (add once built)' },
        { label: 'Screenshot slot 02', caption: 'Cited Q&A workflow (add once built)' },
      ],
    },
    features: [],
  },
  {
    slug: 'hostelhub',
    index: '03',
    name: 'HostelHub',
    category: '03 / Discovery / Maps',
    description:
      'A map-first accommodation search for comparing hostel options by area and opening listing details without losing context.',
    displayTags: ['React', 'Node', 'MongoDB', 'Leaflet'],
    figureLabel: 'FIG. 03 / INTERFACE MOCKUP',
    figureTag: 'MAP SEARCH',
    frameTone: 'hostel',
    mockupAlt: 'Illustrative HostelHub interface mockup showing Pune locality search alongside a map preview.',
    mockup: null,
    repo: 'https://github.com/prasadkundekar/hostel-finder',
    demo: null,
    caseStudy: true,
    caseStudyLabel: 'View overview',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Leaflet'],
    testing: [],
    screenshots: [],
    caseStudyContent: {
      eyebrow: 'Case Study 03 / Location Discovery',
      tagline: 'Compare student stays without losing map context.',
      summary:
        'A student accommodation discovery platform combining locality search, interactive Leaflet maps, and property comparisons in a single browsing workflow.',
      topics: ['Web application', 'Map-based search'],
      statusNote: 'Capabilities below reflect source-level implementation records in this portfolio. Live browser verification and deployment metrics are not claimed here.',
      problem: {
        label: '01 / Problem',
        title: 'Disconnected listings and geography',
        body: 'Searching for student accommodation across separate list and map views makes it harder to compare nearby options, distance to campus, and key property details together.',
      },
      solution: {
        label: '02 / Solution',
        title: 'Map-first discovery workflow',
        body: 'HostelHub brings grid, split, and Leaflet map views together with locality filters, side-by-side comparison, favourites, and booking flows backed by Node.js, Express, and MongoDB.',
      },
      flow: [
        { step: '01 / Search', title: 'Locality filters', body: 'Browse accommodation areas and filters.' },
        { step: '02 / Explore', title: 'Grid, split & map', body: 'Switch views using Leaflet map previews.' },
        { step: '03 / Compare', title: 'Shortlist & review', body: 'Compare properties and save favourites.' },
        { step: '04 / Manage', title: 'Booking & portals', body: 'Handle bookings, owner and admin views.' },
      ],
      stackGroups: [
        { label: 'Frontend & maps', value: 'React, Leaflet' },
        { label: 'Backend API', value: 'Node.js, Express' },
        { label: 'Database', value: 'MongoDB' },
      ],
      screenshotSlots: [
        { label: 'Screenshot slot 01', caption: 'Split map & listing view (add real capture)' },
        { label: 'Screenshot slot 02', caption: 'Comparison & booking flow (add real capture)' },
      ],
    },
    features: [
      'Locality search and filters',
      'Grid, split and map views',
      'Property comparison',
      'Favourites',
      'Booking',
      'Razorpay checkout',
      'Reviews',
      'Notifications',
      'Owner and admin dashboards',
    ].map((l) => f(l)),
  },
]
export const additionalProjects = [
  {
    slug: 'sportsvilla',
    name: 'SportsVilla',
    category: 'Full-Stack',
    meta: 'Collaborative · Feb 2026 – Present',
    summary:
      'A 3-tier full-stack sports information platform with user and administrator portals, structured Mongoose schemas covering 35+ sports, 40+ RESTful API endpoints, and reactive catalog search.',
    stack: ['React 19', 'NestJS 11', 'MongoDB'],
  },
  {
    slug: 'question-paper-generator',
    name: 'AI-Powered Question Paper Generator',
    category: 'AI',
    meta: 'RAG & LangGraph',
    summary:
      'A retrieval-augmented generation platform that creates university examination papers from uploaded academic PDFs with LangGraph workflows, ChromaDB vector retrieval, Bloom’s Taxonomy configuration, and DOCX export.',
    stack: ['React.js', 'FastAPI', 'LangChain', 'LangGraph', 'ChromaDB', 'Groq LLM'],
  },
  {
    slug: 'hotelos',
    name: 'HotelOS',
    category: 'Full-Stack',
    meta: 'Enterprise desktop app',
    summary:
      'A multi-tier hotel management application structured around MVC with reservation management, billing, guest administration, PDF invoice generation, and reporting views.',
    stack: ['Java', 'Swing', 'MySQL', 'JDBC', 'Maven'],
  },
]
export const published = (project) => project.features.filter((x) => x.status !== 'code')
