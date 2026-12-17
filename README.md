# Aditya Kute — Modular Portfolio

## Folder structure

- `index.html` — main page shell; it loads the separate section files.
- `components/header.html` — navigation/header.
- `components/footer.html` — footer.
- `sections/home.html` — hero/home section.
- `sections/about.html` — about section.
- `sections/skills.html` — skills section.
- `sections/experience.html` — experience section.
- `sections/projects.html` — projects section.
- `sections/education.html` — education section.
- `sections/contact.html` — contact section.
- `style.css` — shared styles.
- `script.js` — loads the sections and handles navigation/animations.
- `assets/Aditya_Kute_Resume.pdf` — downloadable resume.

## How to edit

Edit only the relevant HTML file inside `sections/`.
For example, change your skills in `sections/skills.html` without editing About, Experience, or Education.

## How to run

Because the page loads HTML files with JavaScript `fetch()`, do not open `index.html` by double-clicking it.

Open the folder in VS Code, open Terminal, and run:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000

## Notes

The original portfolio content and design have been kept. The duplicate GitHub profile link is not present in the contact panel, and the previously requested footer tagline has been removed.
