# Vansh Cheulkar: portfolio site

Plain HTML, CSS and a tiny bit of JavaScript. No build step, no installs.

## What is in the folder

| File | What it does |
| --- | --- |
| `index.html` | All the content (text, projects, links) |
| `style.css` | Colors, fonts, layout |
| `script.js` | "Copy email" button and the active menu link |
| `Vansh_Cheulkar_Resume.pdf` | The file behind the "Resume (PDF)" links |
| `.nojekyll` | Tells GitHub to serve the files as they are. Leave it. |

## Step 1: Look at it on your computer

1. Unzip the folder.
2. Double-click `index.html`. It opens in your browser.
3. Check the text, links and the look on a phone-sized window too.

## Step 2: Put it on GitHub

1. Go to github.com and click **New repository**.
2. Name it exactly `Vansh-1.github.io` (your username, then `.github.io`).
   This gives you the clean address `https://vansh-1.github.io`.
3. Set it to **Public**. Click **Create repository**.
4. Click **uploading an existing file**.
5. Open the unzipped folder and drag **the files inside it** (not the zip, not the folder itself) into the page. Make sure `.nojekyll` is included. If your computer hides it, skip it, the site still works.
6. Click **Commit changes**.

## Step 3: Turn on GitHub Pages

1. In the repo, go to **Settings**, then **Pages** in the left menu.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set **Branch** to `main` and the folder to `/ (root)`. Click **Save**.
4. Wait 1 to 2 minutes, refresh the page. The green box shows your live link.

## Changing things later

- **Text and links:** edit `index.html`. On GitHub, open the file, click the pencil icon, change it, click **Commit changes**. The site updates in about a minute.
- **Colors:** the top of `style.css` has the color list (`--accent` is the blue).
- **New project:** copy one `<li>...</li>` block inside the `<ul class="index">` list in `index.html` and change the words.
- **GitHub repo link on a project:** add `<a href="YOUR-REPO-URL">Code</a>` inside the project's `detail` block. I left these out because I don't have the repo addresses.

## Check before you publish

- Your phone number and email are on the page, and the resume PDF has them too. Anyone can see them, including spam bots. Delete the phone line in `index.html` if you don't want that.
- The Office Management System link ends in `?i=2`. If that site shows an error page, try the link without it.
- Use a different repo name if you want (like `portfolio`). The site then lives at `https://vansh-1.github.io/portfolio/`. Everything still works.
