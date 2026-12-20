# NouVix Website

A portfolio website for **NouVix** (founder: M Nouman Habib) built with plain HTML, one CSS file and a very small JavaScript file.

## How to open it

Double-click **index.html**. That's all. No installation is needed.

To put it online for free, upload the whole folder to GitHub Pages, Netlify or Vercel.

## Files

| File | What it does |
|---|---|
| `index.html` | Home page (hero with animated laptop, services, featured projects) |
| `projects.html` | All 6 projects from GitHub |
| `team.html` | Team heading + group photo + member cards |
| `about.html` | About NouVix and how we work |
| `contact.html` | Contact details and message form |
| `style.css` | ALL the design for ALL pages (colors, glass effect, layout, phone rules) |
| `script.js` | The only JavaScript: opens and closes the menu on phones (5 lines) |
| `assets/` | Pictures and SVG files |

## How to replace the pictures

Put your own picture in the same folder with the **same file name**. The old placeholder is replaced automatically.

```
assets/images/projects/   labellens-ai.svg   learn-yourself.svg   nou-ai.svg
                          ns-converter.svg   portfolio-website.svg   student-ams.svg
assets/images/team/       group-photo.jpg    member-1.jpg ... member-5.jpg
assets/images/            logo.png   favicon.png
```

Project pictures are SVG drawings that look like each live page. To use a real screenshot instead, save it as a .jpg and change the file name inside the card in projects.html and index.html.
Tip for team photos: use .jpg files. If your picture is .png, either change the file name inside the HTML or convert it to .jpg.

## How to edit things

- **Team members:** open `team.html`, find `Team Member 2` to `Team Member 5` (and the founder card at the top) and change the name, role and the `#` links (GitHub and LinkedIn).
- **Social links (LinkedIn, YouTube, X):** open `index.html`, find `<a href="#"` inside the `socials` box and put your link instead of `#`.
- **Projects:** open `projects.html`. Each project is one `<article class="card">`.
  - `View Project` link = GitHub repository.
  - Round arrow button = live page. To add a live page to a project, copy the `<a class="arrow" ...>` line from another card.
- **Colors:** open `style.css` and change the 4 colors at the top (`:root`).

## Explaining it in your viva

1. **HTML** gives the structure (header, sections, cards, form). Every page has the same navigation bar and footer.
2. **CSS** gives the design. The "liquid glass" look = a light blue see-through background + a small `backdrop-filter: blur()` + a shiny white edge + a blue inner shadow, plus a slow moving wave at the bottom made with `::after` (class `glass`). This gives the "water in a glass" feel.
3. **Responsive design** = CSS `@media` rules at the bottom of `style.css`. On small screens grids become 1 column and the menu becomes a drop-down. The 3-line menu button needs the 5 lines in `script.js`.
4. **SVG pictures** (laptop, footer, icons) are code, not photos. The laptop uses SVG animation (`<animate>`) to type code and show different websites. The footer SVG has `<a>` links around its text, so only those words are clickable.
5. **Contact form** is for show. It does not send e-mail. Pressing Send reloads the page with `#sent` in the link, and CSS (`:target`) shows the green message. To send real messages later, use a service such as Formspree.
6. **Project buttons:** `View Project` opens the GitHub repo and the arrow opens the live site, both in a new tab (`target="_blank"`).

## Admin panel (hidden)

Open `https://mnoumanhabib20.github.io/admin.html` by typing the link (it is not linked anywhere on the site).
First time only: "First-time setup": choose a username + password and paste a GitHub fine-grained token (Contents: Read and write, only this repo). The token is saved encrypted in `data/admin.json`; after that every device signs in with username + password.

Sections: Projects, Team (members, founder card, group photo, "Our Team" text), Home, About Us, Contact, Header & Footer (nav, logo, favicon, footer pictures) and Assets. Every text, heading, link and picture can be changed; only the fields you change are saved. Each save is one commit to GitHub, so all devices stay in sync. GitHub Pages republishes in about a minute.

Do not delete the `NOUVIX:`, `NV:` comments or the `data-nv-*` attributes in the HTML files: the admin uses them to find the parts it updates. `data/site-schema.json` lists the editable fields.
