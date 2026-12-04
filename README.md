# jhoffline.studio

Jonathan Hoff's portfolio, rebuilt from Squarespace in Next.js and hosted on GitHub Pages.

Editing is done in plain Markdown files in `content/`. Layout and styling live in one template and one stylesheet, so a change made once applies to every page.

## 1. Run it on your computer

Needs Node.js 20 or newer.

```bash
cd jhoffline-studio
npm install
npm run dev
```

Open http://localhost:3000. Pages update as you save files.

## 2. Bring over images and your exact copy

```bash
npm run images
```

This downloads any image still linked from Squarespace into `public/images/` and updates the links. The images, videos and fonts from the live site are already in `public/`, so nothing in the project depends on Squarespace any more.

The case study text in `content/work/` was rebuilt from your live pages, but some of it is paraphrased. Paste your exact wording over it where it matters. Add images with `![alt](/images/name.webp "Caption")` and videos the same way with an `.mp4` path (see `CLAUDE.md`).

The Secondary Manager case study is a draft (`draft: true`): it shows in `npm run dev` but stays off the live site until you set `draft: false`.

## 3. Put it on GitHub

Name the repository **`j-hoffline.github.io`** so it works at the root of `https://j-hoffline.github.io` before the domain moves.

With the GitHub CLI:

```bash
git init -b main
git add .
git commit -m "Rebuild portfolio in Next.js"
gh repo create j-hoffline.github.io --public --source=. --push
```

Without it: create an empty repo named `j-hoffline.github.io` on github.com, then:

```bash
git init -b main
git add .
git commit -m "Rebuild portfolio in Next.js"
git remote add origin https://github.com/j-hoffline/j-hoffline.github.io.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow builds and deploys on every push to `main`. Check the **Actions** tab, then visit https://j-hoffline.github.io.

## 4. Move the domain (when the site looks right)

1. On GitHub, **Settings → Pages → Custom domain**: enter `www.jhoffline.studio` and save. (Optional but recommended first: verify the domain under your GitHub profile **Settings → Pages**.)
2. In Squarespace, open the domain's **DNS Settings**. Delete the Squarespace Defaults records for `@` and `www`, then add these custom records:

   | Host | Type | Value |
   | --- | --- | --- |
   | @ | A | 185.199.108.153 |
   | @ | A | 185.199.109.153 |
   | @ | A | 185.199.110.153 |
   | @ | A | 185.199.111.153 |
   | www | CNAME | j-hoffline.github.io |

   Leave any email (MX/TXT) records alone.
3. Wait for DNS to update (often under an hour, up to 24), then tick **Enforce HTTPS** in GitHub Pages.
4. Once everything works, cancel the Squarespace **website** plan but keep the **domain** renewing.

Reference: [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## 5. Edit with Claude Code

From the project folder, run `claude`. It reads `CLAUDE.md`, which explains the structure, the case study conventions and your writing rules. Try:

- "Turn the Commons Police case study into the same structure as AI Navigator."
- "Change the accent color to a deeper blue across the site."
- "Add the screenshots in public/images/police to the Survey Says section with captions."

## Editing cheat sheet

| To change | Edit |
| --- | --- |
| A case study | `content/work/<name>.md` |
| Home intro, skills, tools | `content/home.md` |
| About page | `content/about.md` |
| Name, social links | `content/site.json` |
| Colors, fonts, spacing | Tokens at the top of `src/app/globals.css` |
| Case study layout | `src/components/CaseStudyView.tsx` |

See `CLAUDE.md` for the Markdown blocks (`stats`, `dodont`, `decision`).
