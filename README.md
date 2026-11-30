# DeskAll Systems

The DeskAll Systems website introduces StudyDesk, a study planner for university students in Ghana. It includes product information, a feature overview, a roadmap, and the site's privacy, terms, and refund pages.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Main website |
| `studydesk.html` | StudyDesk product information and questions |
| `privacy.html` | Privacy policy |
| `terms.html` | Terms of use |
| `refunds.html` | Refund policy |
| `style.css` | Shared page styles |
| `main.js` | Network switch, countdown, menu, and page animations |
| `logo.png` | DeskAll Systems logo |
| `LICENSE` | Proprietary license terms |

## Run locally

There is no build step or package installation required. Open `index.html` in a browser, or start a local web server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

Upload the project files to a static website host and use `index.html` as the home page. Keep the HTML pages, stylesheet, script, and logo together so the existing links continue to work.

The site links to the StudyDesk app hosted separately. The custom display font is loaded from Google Fonts.

## License

This project is proprietary. See [LICENSE](./LICENSE) for the terms.
