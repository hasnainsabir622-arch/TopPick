# TopPick

**Discover. Compare. Vote.**

TopPick is a responsive discovery and community-ranking website starter. It includes a homepage, category filters, search, sample pick cards, a light/dark theme toggle, and a working demo vote interaction.

## Run locally

No build tools or package installation required.

1. Download and unzip the project.
2. Open `index.html` in a browser.

For a local web server, you can use VS Code Live Server or run `python -m http.server 8000` in this folder, then visit `http://localhost:8000`.

## Publish free with GitHub Pages

1. Create a GitHub repository named `toppick` (or another name).
2. Upload the contents of this folder to the repository root. `index.html` must be at the root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. GitHub will provide a public `username.github.io/repository` address.

## Important: voting demo limitation

The current vote button stores a vote in the visitor's browser using `localStorage`. It is a front-end demo only:
- Votes are not shared between different visitors or devices.
- Clearing browser storage can reset a visitor's local vote.
- There is no real account/login system or central vote database yet.

For real community voting, the next version needs a backend/database and authentication (for example, Supabase). That setup requires creating a project and adding its public project URL/key; never put a secret service-role key in browser code.

## Editing the sample content

Open `app.js`. The `picks` array near the top contains the sample entries. Each item has:
- `id`, `name`, `category`, `type`, `desc`
- `emoji`, `bg`, `votes`, `rank`

You can add, edit or remove entries there. Current sample vote totals and rankings are illustrative demo content, not verified live rankings.

## Google Search

The page includes a title and meta description. For better discoverability after publishing:
- Add a sitemap and `robots.txt` when the site's URL is final.
- Verify the site in Google Search Console and submit the sitemap.
- Give each category/list its own crawlable page with original, useful content.

Google decides whether and when to index and rank a site; submission does not guarantee placement.
