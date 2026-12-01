import { defineConfig } from "@playwright/test";

const port = 55183;
const origin = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  use: {
    baseURL: origin,
    browserName: "chromium",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium-desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "chromium-narrow", use: { viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: `pnpm start --port ${port}`,
    url: origin,
    env: { NEXT_TELEMETRY_DISABLED: "1" },
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
