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
    repo: null,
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
    status: 'In development',
    stack: ['React', 'Spring Boot', 'FastAPI', 'PostgreSQL', 'pgvector'],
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
    repo: null,
    demo: null,
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Leaflet'],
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
export const published = (project) => project.features.filter((x) => x.status !== 'code')
