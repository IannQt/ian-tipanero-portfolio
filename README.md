# Ian Jay Kyle Tipanero · Portfolio

A plain HTML, CSS and JavaScript site. No build step, no installs. Vercel can host it as is.

## Folder map

```
index.html          page structure (you rarely touch this)
css/style.css       colors, fonts, layout
js/data.js          ALL your info: text, links, tools, projects  <-- edit this
js/app.js           builds the page from data.js (don't need to edit)
assets/images/      your photo and project thumbnails
assets/pdf/         your project PDF files
```

## 1. Change your info

Open `js/data.js` and edit the text between the quotes. Save, refresh the page.
It holds your name, hero text, bio, education, experience, skills, contact, social links, tools and projects.

## 2. Change your photo

Replace `assets/images/profile.jpg` with your photo (keep the same file name), or put a new file in the folder and change `photo:` in `data.js`. A square picture, 600 x 600 px or larger, works best.

## 3. Add a project

In `js/data.js`, copy one block inside `projects:` and change it:

```js
{ title: "My New Project", category: "Web development",
  image: "assets/images/my-new-project.jpg",
  live: "https://your-live-project.example",
  pdf: "assets/pdf/my-new-project.pdf" },
```

- Put the thumbnail screenshot in `assets/images/` (landscape, around 1200 x 750 px).
- `live` adds a "Live View" button that opens the deployed project. Use `""` when there is no live site.
- `pdf` adds a "View PDF" button that opens the document inside your site; clicking elsewhere on the card also opens it. Put the file in `assets/pdf/`. Use `""` when there is no PDF.
- `gallery` (optional) takes an array of screenshot paths and opens them in a navigable gallery when the project card is clicked.
- `category` makes the filter buttons on the Projects page. A new category name creates a new filter automatically.
- Keep a comma after every project except the last one.

## 4. Social links

In `data.js`, under `socials:`, replace each `url: "#"` with your real link, for example `https://github.com/yourname`.

## 5. Tools in the sliding strip

Edit `tools:` in `data.js`. `icon` is one of the logo names below, `color` is its color.

Logos: `b-html5` `b-css` `b-javascript` `b-bootstrap` `b-tailwindcss` `b-php` `b-java` `b-openjdk` `b-mysql` `b-react` `b-sublimetext` `b-git` `b-github` `b-linkedin` `b-xampp` `b-codeigniter` `b-ps` `b-word` `b-excel` `b-powerpoint` `b-claude` `b-openai` `b-canva` `b-facebook` `b-instagram`

Generic icons (Phosphor): `i-code` `i-database` `i-globe` `i-wrench` `i-palette` `i-terminal-window` `i-laptop` `i-desktop` `i-gear` `i-cloud` `i-printer` `i-wifi-high`

Need a logo that is not listed (Figma, Laravel, Node.js, and so on)? Ask Claude to add it.

## 6. Test on your computer

PDFs only load from a server, so do not double click `index.html`. Use one of these:
- VS Code: install the "Live Server" extension, right click `index.html`, choose "Open with Live Server".
- Or in a terminal inside this folder: `python -m http.server 8000`, then open http://localhost:8000

## 7. Publish on Vercel (free)

Option A, with GitHub (recommended, updates itself):
1. Create a GitHub repository and upload everything in this folder (the files must sit at the top level of the repo, with `index.html` at the root).
2. Go to vercel.com, sign in with GitHub, click **Add New > Project**, pick the repository.
3. Leave Framework Preset as **Other**, leave Build Command and Output Directory empty, click **Deploy**.
4. You get a link like `yourname.vercel.app`. Every time you change a file on GitHub, Vercel republishes automatically.

Option B, with the Vercel command line:
1. Install Node.js, then run `npm i -g vercel`
2. Open a terminal in this folder and run `vercel`, answer the questions, then `vercel --prod`

Custom domain: Vercel project > Settings > Domains.

## Notes
- Fonts load from Google Fonts and the PDF viewer loads from cdnjs, so visitors need an internet connection.
- Icons are from Phosphor Icons (MIT) and Simple Icons (CC0).
- The email and phone in Contact are links. Tapping the email opens the visitor's email app.
