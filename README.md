# personal-portfolio

Personal portfolio inspired by Mac OS 8/9, built with HTML, CSS and JavaScript. Features draggable windows, a music player and 4 languages.

## About

The site works like a classic Mac OS desktop: a menu bar at the top, a dock at the bottom and windows you can open, drag, minimize and close. The content (home, projects and now pages) lives inside an "Internet Explorer" window, with back/forward buttons and an address bar.

## Website

https://vitoryki.github.io/personal-portfolio/

## Features

- **Desktop interface:** menu bar with dropdowns (about, contact, help), dock with hover zoom and windows that remember their position and state between pages
- **Internet Explorer window:** loads `home.html`, `projects.html` and `now.html` in an iframe, with navigation history and a resizable window
- **Music player:** library list, search, shuffle, repeat, seek bar and volume control
- **Settings:** toggle the mouse click sound and switch the language
- **4 languages:** English, Portuguese, Japanese and French (Canada), saved in `localStorage`
- **Responsive layout** using Flexbox and CSS Grid
- **Accessible markup:** semantic tags, ARIA attributes, `lang` attributes and keyboard support (Esc closes windows)

## Pages

| Page | Content |
|---|---|
| `index.html` | The desktop (menu bar, dock and windows) |
| `home.html` | Profile, languages, interests and certificates |
| `projects.html` | Projects with my role in each one |
| `now.html` | A small feed of what I'm doing and studying |

## Built with

- HTML5
- CSS3 (Flexbox, Grid, custom properties)
- JavaScript (vanilla, no libraries)
- Google Fonts: Jersey 10 and DotGothic16

## Project structure

```
personal-portfolio/
├── index.html
├── home.html
├── projects.html
├── now.html
├── style.css
├── page.css
├── script.js
├── page.js
├── i18n.js
├── mouseclick.mp3
├── icons/
├── images/
└── music/
    └── playlist.json
```

## Running locally

The music player loads `music/playlist.json` with `fetch`, so the site needs a local server (opening `index.html` directly may not work).

```bash
git clone https://github.com/vitoryki/personal-portfolio.git
cd personal-portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Adding songs

Put the `.mp3` files in the `music/` folder and list their file names in `music/playlist.json`. Use the `Artist - Title.mp3` format so the player can split the artist and the title.

```json
[
  "Artist - Title.mp3"
]
```

## Validation

The HTML pages were checked with the [W3C Markup Validation Service](https://validator.w3.org/).

The `iframe` in `index.html` has no `sandbox` attribute on purpose: the embedded pages are part of this same site and need `localStorage` and scripts to follow the language chosen in the settings.

## Author

**Vitor Sousa**, Computer Science student at CESAR School, Recife, Brazil.

- GitHub: [github.com/vitoryki](https://github.com/vitoryki)
- LinkedIn: [linkedin.com/in/vitorguisousa](https://www.linkedin.com/in/vitorguisousa/)
- E-mail: vgss@cesar.school
