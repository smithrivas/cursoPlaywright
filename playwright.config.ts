import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  /* Si pasados 30 segundos la prueba no se ejecuta, entonces fallará */
  timeout: 30_000,
  /* Si pasados 10 minutos las pruebas no se ejecutan, entonces fallará, se debe configurar según necesidad del proyecto */
  globalTimeout: 10*60*1000,
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true, // Permite pruebas en paralelo
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 1, // Permite 1 reintento cuando se ejecuta de forma local
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://practicesoftwaretesting.com', // El dominio donde se harán pruebas

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on', // Crea un registro detallado de lo que sucedió durante las pruebas
    actionTimeout: 0, // Playwright esperará indefinidamente hasta que la acción pueda ejecutarse
    ignoreHTTPSErrors: true, // Hace que Playwright ignore errores de certificados HTTPS
    video: 'retain-on-failure', // Si falla, guarda video
    screenshot: 'only-on-failure', // Guarda captura solo cuando la prueba falla
    headless: true // El navegador se abre oculto, en segundo plano
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "setup",
      testMatch: /.*\.setup\.tes/
    },
    {
      name: 'chromium',
      dependencies: ["setup"],
      use: { 
        ...devices['Desktop Chrome'], 
        permissions: ["clipboard-read"] 
      }
    }
    /*
    {
      name: 'firefox',
      dependencies: ["setup"],
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      dependencies: ["setup"],
      use: { ...devices['Desktop Safari'] },
    },
    */
    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
