# CI workflows

The workflow verifies pull requests to `dev` or `main` and pushes to `main`. It uses the committed Node.js and pnpm pins, a frozen lockfile, and Chromium smoke tests against the default build on loopback. A second build verifies the public canonical origin, robots.txt, sitemap, and legacy redirects on loopback. See the [setup guide](../../README.md#verify-a-checkout) for the equivalent local commands.

The [GitHub-hosted Ubuntu 24.04 image](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md) already includes Chrome and its system libraries. CI installs only the Chromium headless shell pinned by Playwright, avoiding an Ubuntu package mirror refresh. Use `--with-deps` on Linux hosts that lack the browser libraries.
