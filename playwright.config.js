import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  reporter: [
    ['list'],
    [
      'playwright-qase-reporter',
      {
        mode: 'testops',
        debug: false,
        testops: {
          api: {
            token: '8658f1ea379aa98487f383aacfe520dcbabb50e5603451aa7cc6850ce8863f30',
          },
          project: 'PC',
          uploadAttachments: true,
          run: {
            title: 'Automated Playwright Run',
            complete: true,
          },
        },
      },
    ],
  ],
});