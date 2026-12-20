export const companyContact = {
  email: 'helpdesk@synccommit.com',
  phone: '9344299175',
  phoneHref: 'tel:+919344299175',
};

export const navigation = [
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Careers', to: '/careers' },
];

export const moreNavigation = [
  { label: 'Vision & mission', to: '/vision-mission' },
  { label: 'Technology ecosystem', to: '/ecosystem' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Upcoming projects', to: '/upcoming-projects' },
  { label: 'Team & collaboration', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

// Original local sample illustrations can be used permanently without external image services.
export const images = {
  homeSlides: [
    { src: '/images/events/event-moment-01.svg', alt: 'Abstract illustration of ideas connecting around a shared goal.', title: 'Ideas are better shared.', label: 'Original SyncCommit illustration' },
    { src: '/images/events/event-moment-02.svg', alt: 'Abstract illustration representing a digital learning meetup.', title: 'Make room for curiosity.', label: 'Original SyncCommit illustration' },
    { src: '/images/team/team-collaboration.svg', alt: 'Abstract illustration of a connected collaborative workspace.', title: 'Build the next thing together.', label: 'Original SyncCommit illustration' },
  ],
  pageHeroes: {
    about: { src: '/images/sample/people.svg', alt: 'Sample people illustration for SyncCommit.' },
    services: { src: '/images/sample/services.svg', alt: 'Sample services illustration for SyncCommit.' },
    projects: { src: '/images/sample/projects.svg', alt: 'Sample projects illustration for SyncCommit.' },
    vision: { src: '/images/sample/vision.svg', alt: 'Sample vision illustration for SyncCommit.' },
    ecosystem: { src: '/images/sample/ecosystem.svg', alt: 'Sample ecosystem illustration for SyncCommit.' },
    team: { src: '/images/sample/people.svg', alt: 'Sample people illustration for SyncCommit.' },
    events: { src: '/images/sample/events.svg', alt: 'Sample events illustration for SyncCommit.' },
    careers: { src: '/images/sample/careers.svg', alt: 'Sample careers illustration for SyncCommit.' },
    contact: { src: '/images/sample/contact.svg', alt: 'Sample contact illustration for SyncCommit.' },
    achievements: { src: '/images/milestones/achievement.svg', alt: 'Original illustrative trophy artwork; not a claim of an actual award.' },
    upcoming: { src: '/images/upcoming/upcoming-project.svg', alt: 'Original abstract illustration representing ideas in progress; not a project announcement.' },
    privacy: { src: '/images/sample/privacy.svg', alt: 'Sample privacy illustration for SyncCommit.' },
    terms: { src: '/images/sample/privacy.svg', alt: 'Sample privacy illustration for SyncCommit.' },
  },
};

// Illustrative ideas only; no client engagements or delivery claims are represented here.
export const projects = [
  {
    slug: 'responsible-ai-assistant',
    title: 'Responsible AI assistant',
    category: 'Artificial intelligence',
    status: 'Concept',
    summary: 'An illustrative concept for a grounded assistant that helps teams find answers in their own approved knowledge.',
    description: 'This sample project direction explores retrieval, permissions, source citations, and human review. It is a concept, not a shipped product or customer engagement.',
    image: '/images/projects/responsible-ai-assistant.svg',
    imageAlt: 'Original illustrative interface artwork for the responsible AI assistant concept.',
    tags: ['AI', 'Knowledge tools', 'Human review'],
  },
  {
    slug: 'workflow-copilot',
    title: 'Workflow copilot',
    category: 'Artificial intelligence',
    status: 'Concept',
    summary: 'An illustrative concept for reducing repetitive steps while keeping people in control of important decisions.',
    description: 'This sample project direction considers connected workflows, transparent automation, and clear approval steps. It is a concept, not a live system or measured result.',
    image: '/images/projects/workflow-copilot.svg',
    imageAlt: 'Original illustrative flow diagram artwork for the workflow copilot concept.',
    tags: ['AI', 'Automation', 'Product design'],
  },
  {
    slug: 'connected-service-experience',
    title: 'Connected service experience',
    category: 'Digital products',
    status: 'Sample direction',
    summary: 'A sample direction for making complex service journeys clearer across digital touchpoints.',
    description: 'This representative design direction shows how research, journey mapping, and interface design might come together. No customer or delivery is implied.',
    image: '/images/projects/service-experience.svg',
    imageAlt: 'Original illustrative interface artwork for a connected digital service concept.',
    tags: ['Digital product', 'Experience design'],
  },
  {
    slug: 'ecommerce-experience-concept',
    title: 'E-commerce experience',
    category: 'E-commerce',
    status: 'Concept',
    summary: 'A sample commerce concept focused on clearer discovery, product comparison, and checkout steps.',
    description: 'An illustrative product direction only. No store, client engagement, conversion improvement, or completed delivery is claimed.',
    image: '/images/projects/ecommerce-experience.svg',
    imageAlt: 'Original illustrative shopping interface artwork for the e-commerce concept.',
    tags: ['E-commerce', 'Digital product', 'Experience design'],
  },
  {
    slug: 'hr-management-concept',
    title: 'HR management workspace',
    category: 'People operations',
    status: 'Concept',
    summary: 'A sample HR workspace concept for bringing common people-operations tasks into a clearer flow.',
    description: 'An illustrative product direction only. It is not a live HR system, does not process employee records, and has no associated organization or measured outcome.',
    image: '/images/projects/hr-management.svg',
    imageAlt: 'Original illustrative people operations dashboard artwork for the HR concept.',
    tags: ['HR management', 'Workflow', 'Digital product'],
  },
  {
    slug: 'hospital-health-application-concept',
    title: 'Hospital health application',
    category: 'Healthcare',
    status: 'Concept',
    summary: 'A sample hospital app concept for simpler appointment preparation and care navigation.',
    description: 'An illustrative concept only, not a clinical tool or hospital deployment. It does not provide medical advice, access patient information, or claim clinical validation.',
    image: '/images/projects/hospital-health-app.svg',
    imageAlt: 'Original illustrative mobile interface artwork for the hospital app concept; not clinical guidance.',
    tags: ['Healthcare', 'Mobile application', 'Patient experience'],
  },
  {
    slug: 'skydiving-projects',
    title: 'Skydiving Projects',
    category: 'Sports & training',
    status: 'In planning',
    summary: 'Indoor skydiving training, with outdoor training pending government approval.',
    description: 'A skydiving project focused on indoor training in a controlled wind-tunnel environment. Outdoor skydiving training is pending government approval and will begin only after the required approvals are granted.',
    image: '/images/projects/skydiving-training.svg',
    imageAlt: 'Illustration of indoor wind-tunnel training and an outdoor parachute.',
    tags: ['Indoor training', 'Outdoor training', 'Government approval pending'],
    trainingNotice: true,
  },
];

export const technologyEcosystem = [
  { name: 'AWS', label: 'Cloud platform', icon: 'cloud' },
  { name: 'Cloudflare', label: 'Cloud & edge platform', icon: 'cloud' },
  { name: 'React', label: 'UI technology', icon: 'code' },
  { name: 'OpenAI Codex', label: 'AI development tool', icon: 'ai' },
  { name: 'Google Play', label: 'Store listing not configured', icon: 'play', marketplace: true },
  { name: 'Apple App Store', label: 'Store listing not configured', icon: 'mobile', marketplace: true },
];
export const appStoreLinks = { googlePlay: null, appleAppStore: null };

// No confirmed company events or published dates have been supplied yet.
export const events = [];
// Company incorporation date supplied by SyncCommit; no award claims are implied.
export const achievements = [
  { id: 'incorporation', date: '17 December 2026', title: 'SyncCommit incorporated', description: 'SyncCommit Technologies Private Limited incorporated with a focus on web, mobile, AI, and robotics development.' },
  { id: 'product-showcase', date: 'Company website', title: 'Product showcase online', description: 'The company website introduces 16 product banners across business operations, communication, learning, health, and professional connections.' },
];
// No confirmed or publicly announced upcoming projects have been supplied yet.
export const upcomingProjects = [];
// No employee profile details or approved team photographs have been supplied yet.
export const teamProfiles = [];
// No approved open job requisitions have been supplied yet.
export const jobOpenings = [];

export const homeSlides = images.homeSlides;
