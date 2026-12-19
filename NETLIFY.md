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
- Main domain `https://ambar.ch/`: valid Let's Encrypt certificate and anonymous HTTP 200 verified on 16 December 2026. `www.ambar.ch` redirects to the apex over valid HTTPS. Main content remains commit `4c79cec` (coming-soon).
- Separate beta project: `ambar-beta`, ID `b2563deb-62c4-4a71-95c6-dd22b28e70bb`, same GitHub repository, publishing **develop**. Custom domain `https://beta.ambar.ch/`; Netlify address `https://ambar-beta.netlify.app/`. Public, valid TLS and HTTP 200 verified. This project's Netlify "production branch" is develop; it does not deploy the main Git branch. User explicitly chose this architecture to preserve Hostpoint DNS and the develop branch name.
- Separate manual media project: `ambar-media`, ID `c6210865-58c7-44cb-8eec-8cac40a593df`, domain `media.ambar.ch`, Netlify address `ambar-media.netlify.app`. No Git connection. Public. Empty starter index.html deployed on 16 December 2026, deploy `6b223e8a40d9a760031ceafa`. No photos uploaded or inspected. Valid Let's Encrypt certificate, TLS 1.3, anonymous HTTPS 200 and HTTP 301 to HTTPS verified on 16 December 2026 (HEAD requests only).
- Hostpoint records: apex A `75.2.60.5`; www CNAME `ambar-website.netlify.app`; beta CNAME `ambar-beta.netlify.app`; media CNAME `ambar-media.netlify.app`. Old Hostpoint AAAA record removed by the owner. DNS remains owner-managed.
- Private image source base: `https://media.ambar.ch/`. Do not request any media image URLs or inspect uploaded images. Use `https://beta.ambar.ch/?review=1` for website previews, keeping those URLs inactive.
- Final checks on 16 December 2026: ambar.ch, www.ambar.ch, beta.ambar.ch and media.ambar.ch all have valid hostname-matching TLS certificates, anonymous HTTPS responses of 200 and HTTP-to-HTTPS redirects. www redirects to the apex. The beta HTML contains the new media-host URL. The main Git branch remains unchanged.
- Do not upgrade the plan or buy services. Netlify currently indicates the Free plan and a required Netlify badge.

For changes: work locally on develop, check the requested change, commit, and push develop. Verify the branch build succeeds. The local pre-push hook blocks main by default.
