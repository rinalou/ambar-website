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
- On 15 December 2026, the owner explicitly approved making both production and develop public. Netlify now confirms Public for production and Deploy Previews. Anonymous HTTPS requests to both netlify.app addresses returned 200 and the expected pages, without login redirects.
- `ambar.ch` and `www.ambar.ch` are registered as project domains. The owner reports adding the DNS records at Hostpoint. At the last check, Hostpoint's authoritative nameserver still returned the previous A/AAAA records and Netlify showed Waiting on DNS. Custom-domain HTTPS is enabled to provision automatically once DNS points to Netlify; do not claim it is working until verified. DNS remains owner-managed.
- Do not upgrade the plan or buy services. Netlify currently indicates the Free plan and a required Netlify badge.

For changes: work locally on develop, check the requested change, commit, and push develop. Verify the branch build succeeds. The local pre-push hook blocks main by default.
