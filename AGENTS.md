# Working on ambar-website

- This folder is the repository root for `https://github.com/rinalou/ambar-website`. All development happens locally on `develop`, then is pushed to `origin/develop`.
- `main` is production. NEVER commit, merge, push or deploy changes to `main` without the user's explicit approval for that release. Existing authorisation to manage GitHub/Netlify does not grant production release approval.
- `.githooks/pre-push` blocks main pushes by default. Only for an explicitly approved release may `AMBAR_PRODUCTION_APPROVED=1` be set for that single push; never persist it or bypass the hook.
- Configure Netlify's production branch as `main` and enable a separate branch-deploy preview for `develop`. A push to `develop` must not publish to production.
- The user has authorised the assistant to manage commits and configure GitHub/Netlify. After completing and checking a requested change here, create a concise commit. Preserve the existing history and unrelated user changes. Never force-push.
- DNS changes at Hostpoint are reserved for the user. Provide the exact hosting-supplied records; do not change DNS yourself.
- This is the single active project folder, `Code/ambar-website`. The branch determines its contents: `main` retains the coming-soon page, while `develop` contains the full landing page and is the basis for the future project website. Leave the other Code folders as snapshots until the user authorises the second cleanup step.
- No framework, dependencies or build step is required; Netlify publishes `.`.
- Never read, preview, copy, stage or upload private photographs without a new explicit instruction permitting that action. Public/unmarked imagery from the sanitised Figma handover is allowed. `assets/private/` is ignored except its README. Use the existing data-private-src mapping and placeholder; do not scan this directory.
- Before any browser preview of the full landing page, use `?review=1` so private resource paths remain inactive. Never open previews containing private photos. The owner performs the actual private-photo crop checks.
- Private photos are served from `https://media.ambar.ch/` and uploaded manually by the owner to the separate `ambar-media` Netlify project. Never fetch, download, preview, list or inspect media image files; do not visit media URLs. Metadata-only project configuration is allowed. Review mode must keep the external media URLs inactive too.
- For Figma updates, use only the user's sanitised Ambar-Handover file, not the original design containing private pictures.
- Avoid including operating-system files, secrets, local credentials or unrelated workspace folders in commits.
- Keep fonts local and preserve their licence files.
- GitHub CLI is available at the workspace's `Tools/GitHubCLI/gh`, outside this repository. Authentication is configured using its credential helper; do not print or read stored tokens.
- In this environment, the available Git binary is `/Users/lorena/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/git/bin/git`. For remote operations, put its `bin` directory first in `PATH` and set `GIT_EXEC_PATH` to the sibling `libexec/git-core` directory. The system `/usr/bin/git` currently requires missing Apple developer tools.
