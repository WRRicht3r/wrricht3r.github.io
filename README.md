
# William Richter — Professional Portfolio

Personal website showcasing my work in Web3 research, writing, institutional blockchain communications, and technical documentation.

The portfolio highlights my experience in:

- Blockchain protocols, governance, DeFi, and CBDCs
- Institutional communications and public-sector technology
- Technical proposals, RFPs, and tender documentation
- Research, journalism, and editorial contributions
- Open-source projects and technical documentation
- Public speaking, workshops, and industry engagement

## Previewing Changes Before a Pull Request

From the repository root, start the local preview:

```bash
bash scripts/preview.sh
```

Open the page in a browser at:

[http://127.0.0.1:4000](http://127.0.0.1:4000)

The preview renders the current branch and refreshes when Jekyll rebuilds after
file changes. Review the page at desktop and mobile widths, then stop the server
with `Ctrl+C` before opening a pull request. Install dependencies first with
`bundle install` if needed. If port 4000 is already in use, choose another port,
for example `JEKYLL_PORT=4001 bash scripts/preview.sh`, and open that port in
your browser.

## Editing the Website

Open the repository in your preferred text editor, such as Visual Studio Code.

Edit the relevant Markdown, HTML, and CSS files to update website content, publications, projects, professional experience, or visual styling.

Jekyll automatically rebuilds the website when changes are saved. Refresh your browser to view the updated content.

## Contact

- [LinkedIn](https://www.linkedin.com/in/williamrichter-web3/)
- [GitHub](https://github.com/WRRicht3r)
- [Email](mailto:ryan.rrr66@gmail.com)

## GitHub Pages deployment

The production URL is https://wrricht3r.github.io/.

GitHub Pages uses GitHub Actions. Only the main branch may deploy to the
github-pages environment. Pull requests build without deploying; merging a
pull request into main triggers the production build and deployment.

Make changes on a new branch and submit a pull request with signed commits.
All files are owned by @WRRicht3r in .github/CODEOWNERS. The main branch
requires signed commits, the build status check, resolved conversations, and
one approval through the active “Owner review for main” ruleset.

The ruleset gives the owner account a pull-request-only bypass for its review
requirement. The exception is account based: the owner can merge a PR without
an approval, whether or not they authored it. Signed commits, build checks,
and the other classic branch protections still apply. GitHub does not offer
an exception limited only to PRs authored by the owner.

Do not push directly to main.

Validate production output locally with `JEKYLL_ENV=production bundle exec jekyll build`.

## Pull requests with GitHub CLI

Install GitHub CLI with `brew install gh`, then authenticate with `gh auth login`.
After committing signed changes and pushing the branch, create a pull request
with `gh pr create --fill`. Use `gh pr view` to review its state and checks.
