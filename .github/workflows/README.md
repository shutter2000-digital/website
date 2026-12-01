# CI workflows

The foundation workflow verifies pull requests to `main` and pushes to `main`. It uses the committed Node.js and pnpm pins, a frozen lockfile, and Chromium smoke tests against the production build on loopback. See the [setup guide](../../README.md#verify-a-checkout) for the equivalent local commands.
