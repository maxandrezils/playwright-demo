import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    /* Run tests in files in parallel */
    fullyParallel: true,
    /* Fail the build on CI if you accidentally left test.only in the source code. */
    forbidOnly: !!process.env.CI,
    /* Retry on CI only */
    retries: process.env.CI ? 2 : 0,
    /* Opt out of parallel tests on CI. */
    workers: process.env.CI ? 1 : undefined,
    /* Reporter to use. See https://playwright.dev/docs/test-reporters */
    reporter: 'html',
    /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
    /* Start the local Astro store before running the tests. */
    webServer: {
        command: 'pnpm build && node scripts/serve.mjs 4322',
        url: 'http://127.0.0.1:4322/',
        reuseExistingServer: !process.env.CI,
    },
    use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
        baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:4322/',
        ignoreHTTPSErrors: true,
        trace: 'on-first-retry',
        navigationTimeout: 60000,
        actionTimeout: 60000,
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },

        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },

        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },
    ],
});
