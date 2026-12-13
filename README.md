# William Richter’s portfolio

Personal portfolio for William Richter, a blockchain researcher and writer focused on institutional communications. The site presents his expertise, selected work, technical contributions, and speaking appearances.

The site runs on GitHub Pages with Jekyll. The homepage content lives in `index.md`, the page layout lives in `_layouts/portfolio.html`, and styles, filters, and the headshot live in `assets/`.

## Edit and preview locally

Install Git, Ruby, and Bundler if needed. Open Terminal in the extracted folder, where `Gemfile` and `index.md` are located. Run:

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

Open http://127.0.0.1:4000/ on the same computer. Edit `index.md` and refresh to review changes. Use Markdown links such as `[Event recording](https://example.com)`. Add a section at the end with a `## Heading`. Keep the `portfolio-slot` comments in place. Stop the server with Ctrl+C.

## Store the test version privately

Create an empty **private** repository named `wrricht3r.github.io` in William’s GitHub account. Skip GitHub’s options to initialize a README, license, or .gitignore. Leave **Settings → Pages** disabled during testing. A private repository does not make a published Pages site private on a personal account. Share access to the repository with reviewers as needed so they can preview it locally.

For a new, empty repository, sign in to GitHub from your Git client and run these commands from the extracted folder:

```sh
git init -b main
git add .gitignore Gemfile README.md _config.yml index.md _layouts assets
git diff --cached --stat
git commit -m "Add portfolio site"
git remote add origin https://github.com/WRRicht3r/wrricht3r.github.io.git
git push -u origin main
```

If the repository already has commits, clone it first and copy these files into the clone. Review existing files before replacing them. Remove the old portfolio `index.html` or `.nojekyll` if present so Jekyll can build `index.md`.

## Publish when ready

1. Complete or remove the draft prompts and review the contact details and publication permissions. Making the repository public also exposes its commit history. Keep private review notes and confidential material outside the repository.
2. In **Settings → General → Danger Zone → Change repository visibility**, choose **Public**.
3. In **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, **Branch** to **main**, and **Folder** to **/ (root)**. Click **Save**.
4. After GitHub reports a successful deployment, visit [wrricht3r.github.io](https://wrricht3r.github.io/). Enable **Enforce HTTPS** if available.
5. For future updates, preview locally, then commit the files you changed and run `git push`. GitHub Pages redeploys after a push to `main`.

The supplied `.gitignore` excludes common computer metadata, local credentials, and generated build output from Git staging.
