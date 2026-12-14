
# William Richter — Professional Portfolio

Personal website showcasing my work in Web3 research, writing, institutional blockchain communications, and technical documentation.

The portfolio highlights my experience in:

- Blockchain protocols, governance, DeFi, and CBDCs
- Institutional communications and public-sector technology
- Technical proposals, RFPs, and tender documentation
- Research, journalism, and editorial contributions
- Open-source projects and technical documentation
- Public speaking, workshops, and industry engagement

## Viewing the Website Locally

From the repository's root directory, run:

```bash
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

Open the website in your browser:

[http://localhost:4000](http://localhost:4000)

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

In repository Settings → Pages, select **GitHub Actions** as the build source.
If the github-pages environment restricts deployment branches, allow
`deploy/github-pages`.

Pushes to `deploy/github-pages` build and deploy the site through
`.github/workflows/pages.yml`. Pull requests build without deploying.
Make future changes on a new branch, review them, then merge into the deployment
branch. Do not push directly to main.

Validate locally with `JEKYLL_ENV=production bundle exec jekyll build`.
