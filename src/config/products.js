// Banner files are served from the same Cloudflare deployment as the website.
export const productSlides = [
  ['business-agents-automation', 'Business Agents', 'Email, workflows, company knowledge, and business queries.'],
  ['business-dashboard', 'Business Dashboard', 'Analytics, projects, team performance, and business insights.'],
  ['email-communication', 'SyncCommit Email', 'Organized inboxes and smarter business communication.'],
  ['erp-enterprise-planning', 'SyncCommit ERP', 'Connected enterprise resource planning.'],
  ['erp-unified-operations', 'ERP — Unified Operations', 'Finance, inventory, operations, HR, analytics, and workflows.'],
  ['health-connected-care', 'SyncCommit Health', 'Connected digital health for patients, providers, and care teams.'],
  ['world-review-trust-network', 'World Review System', 'A global review and trust network.'],
  ['business-agents-intelligence', 'Business Agents — Intelligence', 'Intelligent automation for everyday business operations.'],
  ['learning-academy', 'Learning Academy', 'Role-based learning for software, AI, CAD, civil engineering, and more.'],
  ['health-patient-wellness', 'Health — Patient Wellness', 'Health records, wellness insights, and appointment support.'],
  ['social-network', 'Social Network', 'Connect through work, interests, health, and community.'],
  ['world-review-verification', 'World Review — Trust Verification', 'Reviews and trust verification across people and businesses.'],
  ['professional-profiler', 'SyncCommit Profiler', 'Showcase your professional profile and discover opportunities.'],
  ['connect-profiler', 'Connect Profiler', 'Professional profiles, credentials, and connections.'],
  ['email-business-collaboration', 'Email — Business Collaboration', 'Business conversations, search, and team collaboration.'],
  ['user-management', 'User Management', 'Manage connections and user identities.'],
].map(([slug, title, description]) => ({
  slug, title, description,
  src: `/images/products/synccommit-${slug}.png`,
  alt: `SyncCommit ${title} product banner. ${description}`,
}));
