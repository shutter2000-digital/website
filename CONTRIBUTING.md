# Contributing

1. Select or create an issue and agree on acceptance criteria.
2. Use the branch lifecycle below to choose the topic branch before editing. Use the primary `website/` checkout for Website implementation.
3. Read AGENTS.md and the relevant project documentation. Keep each commit focused on one change and include the tests and docs it needs. Stage specific paths or hunks when a file contains several changes.
4. Validate the exact topic branch and review its committed comparison against `origin/dev`. Keep other work and company content awaiting approval in their local locations.
5. Open a pull request with `dev` as its base. Describe the outcome, link the issue, and record the checks run at the reviewed commit. Request review and merge after required checks and approval.

Use a separate reviewed PR to promote the tested preview from `dev` to `main`. Use your GitHub-associated commit email and let the work determine the number of commits.

## Website branch lifecycle

- Before editing, identify the Website section, intended outcome, and related issue. Check local changes, existing topic branches, and open PRs. Reuse an active branch when it already covers that outcome and targets `dev`. Give a new, independently reviewable feature set its own branch, such as `feat/web-011-contact-quote-form`. Use the appropriate `fix/`, `docs/`, `test/`, or `chore/` prefix for other work.
- Fetch `origin/dev` and branch from it before implementing new work. Use a clean checkout or isolate existing unrelated edits first. Verify the branch you are on and keep implementation, tests, and in-scope follow-ups there. Open its PR against `dev`.
- After GitHub confirms the PR merged into `dev`, fetch the updated refs and verify that the reviewed head was included. For a squash or rebase merge, confirm the recorded merge and check for commits added to the branch after the reviewed head. Check for other open PRs and active worktrees. Switch any clean checkout off the topic branch, then delete the merged branch from GitHub and locally. Preserve branches that still contain unique work or have an active review, and keep `dev` and `main` as long-lived branches.
