// Third-party (and self-hosted) services MCP Warp relies on. Rendered as a
// table on /privacy/ — see src/pages/privacy.astro. The payment provider row
// is not listed here; it's derived from src/data/paymentProvider.ts and
// rendered separately when a provider is set.
export interface Provider {
  name: string;
  purpose: string;
  selfHosted: boolean;
  privacyUrl: string | null;
}

export const providers: Provider[] = [
  {
    name: 'Cloudflare',
    purpose: 'Network edge: TLS termination and DDoS protection; R2 storage for database backups',
    selfHosted: false,
    privacyUrl: 'https://www.cloudflare.com/privacypolicy/',
  },
  {
    name: 'Hosting provider',
    purpose: 'Website and service hosting',
    selfHosted: false,
    privacyUrl: null,
  },
  {
    name: 'Brevo',
    purpose: 'Transactional email (EU): administrator notices, including abuse flags, plan-change emails to users, and forum email notifications',
    selfHosted: false,
    privacyUrl: 'https://www.brevo.com/legal/privacypolicy/',
  },
  {
    name: 'Backblaze B2',
    purpose: 'Storage for files uploaded to the community forum (EU)',
    selfHosted: false,
    privacyUrl: 'https://www.backblaze.com/company/policy/privacy',
  },
  {
    name: 'YouTube (Google)',
    purpose: 'Embedded videos on documentation pages',
    selfHosted: false,
    privacyUrl: 'https://policies.google.com/privacy',
  },
  {
    name: 'Discourse',
    purpose: 'Community forum',
    selfHosted: true,
    privacyUrl: 'https://www.discourse.org/privacy',
  },
  {
    name: 'Keycloak',
    purpose: 'Authentication for the forum, dashboard, CLI, and MCP-client OAuth',
    selfHosted: true,
    privacyUrl: 'https://www.keycloak.org/privacy',
  },
  {
    name: 'PostgreSQL',
    purpose: 'Account, server, and subscription storage',
    selfHosted: true,
    privacyUrl: null,
  },
  {
    name: 'NATS',
    purpose: 'Internal event streaming',
    selfHosted: true,
    privacyUrl: null,
  },
  {
    name: 'OpenTelemetry',
    purpose: 'Service health monitoring',
    selfHosted: true,
    privacyUrl: null,
  },
  {
    name: 'Traffic monitoring',
    purpose: 'Fair use and abuse detection on tunnel traffic',
    selfHosted: true,
    privacyUrl: null,
  },
  {
    name: 'Umami',
    purpose: 'Cookieless page-view analytics on mcpwarp.io',
    selfHosted: true,
    privacyUrl: null,
  },
];
