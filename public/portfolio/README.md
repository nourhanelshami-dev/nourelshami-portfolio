# Nourhan Elshami — Personal Portfolio

A modern, fully responsive personal portfolio website built with plain **HTML5, CSS3, Bootstrap 5, JavaScript and Font Awesome**. No build tools, no frameworks, no backend.

## Sections

Home · About · Skills · Experience · Projects · Teaching · Contact

## Project structure

```
portfolio/
├── index.html          # All page markup
├── css/
│   └── style.css       # Custom design system (dark navy / white / cyan)
├── js/
│   └── main.js         # Navbar, typing effect, scroll reveal, filters, form
├── images/             # Profile + project images
└── README.md
```

## How to run locally

1. Download / clone the project.
2. Open the `portfolio` folder in **VS Code**.
3. Double-click `index.html`, or right-click it and choose **Open with Live Server** (recommended).

All paths are relative, so the site also works by simply opening `index.html` in a browser.

## How to customize

- **Text & links:** edit `index.html` (name, intro, experience entries, project titles, Live Demo / GitHub URLs, email, GitHub and LinkedIn links).
- **Colors & fonts:** edit the CSS variables at the top of `css/style.css` (`--navy-900`, `--cyan`, `--radius`, …).
- **Images:** replace the files inside `images/` keeping the same file names, or update the `src` attributes.
- **Skill percentages:** change the `data-value` attribute on each `.progress-bar` in `index.html`.
- **Typing roles:** edit the `roles` array in `js/main.js`.

## Deploy to GitHub Pages

1. Create a new GitHub repository and push the project files (with `index.html` at the repository root).
2. Go to **Settings → Pages**.
3. Under *Build and deployment*, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.
4. Your site will be live at `https://<username>.github.io/<repository>/`.

## Deploy to Netlify

- **Drag & drop:** open [app.netlify.com/drop](https://app.netlify.com/drop) and drop the `portfolio` folder.
- **From Git:** connect the repository, leave the build command empty and set the publish directory to `/`.

## Notes

- The contact form is front-end only: it validates the input and opens the visitor's email client. To receive messages directly, connect it to a service such as Formspree, Netlify Forms, or your own PHP mail script.
- Bootstrap, Font Awesome and Google Fonts load from public CDNs, so an internet connection is needed for full styling.

## License

Free to use and modify for personal use.
