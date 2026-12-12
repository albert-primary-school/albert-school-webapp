/** @type {import('@lhci/cli').LHCIConfig} */
module.exports = {
  ci: {
    collect: {
      startServerCommand: "pnpm exec next start -p 3005",
      startServerReadyPattern: "Ready in",
      startServerReadyTimeout: 60000,
      numberOfRuns: process.env.CI ? 3 : 1,
      url: [
        "http://localhost:3005/",
        "http://localhost:3005/contact",
        "http://localhost:3005/curriculum-2022",
        "http://localhost:3005/information-for-parents",
        "http://localhost:3005/design-system",
      ],
      settings: {
        preset: "desktop",
        chromeFlags: "--no-sandbox --disable-gpu",
      },
    },
    assert: {
      assertions: {
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:best-practices": ["error", { minScore: 0.95 }],
        "categories:seo": ["error", { minScore: 0.95 }],
        "categories:performance": ["warn", { minScore: 0.85 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci",
    },
  },
};
