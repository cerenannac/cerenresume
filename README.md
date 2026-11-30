# cerenannac.com

Personal website of **Ceren Annac** — Biology & Computer Science double major at Long Island University, Brooklyn.

Live: [https://cerenannac.com](https://cerenannac.com)

## What's on the site
 
- About & education
- Research experience and peer-reviewed publication
- Laboratory experience (expandable by course)
- Projects with category filters
- Skills, coursework, leadership
- Contact links and a downloadable CV
- Guestbook powered by a Cloudflare Worker
- Light / dark mode, mobile menu, responsive layout

## Tech

HTML, CSS and vanilla JavaScript — no build step. Hosted on Cloudflare Pages.

## Structure

```
/
├── index.html
├── style.css
├── main.js
├── functions/
│   └── comments.js
├── schema.sql
├── assets/
│   └── Ceren_Annac_CV.pdf
├── research.md
└── README.md
```

## Run locally

```
git clone https://github.com/cerenannac/cerenresume
cd cerenresume
```

Open `index.html` in a browser (or run `python3 -m http.server` and visit http://localhost:8000).

## Updating the CV

Replace `assets/Ceren_Annac_CV.pdf` with the new file (keep the same name), commit and push. Cloudflare Pages redeploys automatically.

## Guestbook API

Handled by a Cloudflare Pages Function (`functions/comments.js`) with a D1 database bound as `DB`.
Create the table with `schema.sql`.

- `GET /comments` returns the latest 50 comments
- `POST /comments` with `{ "name", "message" }` adds one

## License

MIT
