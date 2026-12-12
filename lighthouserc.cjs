/**
 * Lighthouse CI configuration for DP Services Contact Center.
 * Runs against the production build served by `astro preview`.
 *
 * See https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md
 */
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run preview -- --port 4321',
      url: [
        'http://localhost:4321/',
        'http://localhost:4321/diensten/',
        'http://localhost:4321/receptie-dappel/',
        'http://localhost:4321/contact-ons/',
        'http://localhost:4321/fr/',
        'http://localhost:4321/es/',
      ],
      numberOfRuns: 1,
      settings: {
        locale: 'nl',
      },
    },
    assert: {
      // Category-level budgets. Kept intentionally attainable for a media-heavy
      // hero (video) while still catching regressions in SEO and accessibility.
      assertions: {
        'categories:performance': ['warn', { minScore: 0.7 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.95 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
