import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env.js';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    reporter: [
        ['html'],
        ['list']
    ],

    use: {

        baseURL: env.baseUrl,

        headless: true,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry'

    },

    projects: [
        {
            name: 'setup',
            testMatch: /auth\.setup\.spec\.js/
        },

        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                storageState: 'playwright/.auth/user.json'
            },
            dependencies: ['setup']
        }
    ]

});