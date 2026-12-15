# Deployment configuration

- Repository: https://github.com/rinalou/ambar-website
- Netlify team: `rinalou`
- Netlify project: `ambar-website`
- Project ID: `857f443d-2391-409f-8d45-1aad2eb9b5e0`
- Dashboard: https://app.netlify.com/projects/ambar-website/manage
- Production branch: `main`. Do not push, merge or release changes here without explicit user approval for the individual release.
- Branch preview enabled specifically for `develop`: https://develop--ambar-website.netlify.app
- Base Netlify address: https://ambar-website.netlify.app
- Build command: none. Publish directory: `.` (netlify.toml).
- Active local repository: `Code/ambar-website`. Main holds the coming-soon page; develop holds the full landing page from the preserved Handover folder.
- Full landing-page reviews must use `https://develop--ambar-website.netlify.app/?review=1`; do not load private photo files. Private originals were not migrated or uploaded and are ignored by Git.
- Access currently private (owner only), as created by Netlify. Do not claim the public launch is complete.
- `ambar.ch` and `www.ambar.ch` are registered as project domains. DNS at Hostpoint has NOT been changed. HTTPS for these domains is pending DNS. The user explicitly wants DNS and public launch handled later, once ready.
- Do not upgrade the plan or buy services. Netlify currently indicates the Free plan and a required Netlify badge.

For changes: work locally on develop, check the requested change, commit, and push develop. Verify the branch build succeeds. The local pre-push hook blocks main by default.
