# Jithin C · Portfolio

A static portfolio for cloud platform engineering, DevSecOps, security, FinOps, and AI-assisted engineering. It uses plain HTML, CSS, and vanilla JavaScript. There is no build step, external runtime dependency, backend, or database. The six pages work on GitHub Pages, including repository subdirectory URLs.

## Preview locally

From this folder, run `python3 -m http.server 8000` and open `http://localhost:8000/`. Relative links also work when the site is hosted below a repository subdirectory.

## Resume and cover letter

The **Resume** page (`resume.html`) shows readable HTML previews of both Word documents and provides download buttons for the originals.

Set up a local Python environment once from the project folder (macOS/Linux):

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

On later terminal sessions, run `source .venv/bin/activate` again. After adding or replacing a resume or cover letter in `resume/`, run:

```sh
python scripts/update_resume.py
```

The command chooses the newest resume DOCX and the newest DOCX whose filename contains `cover` or `letter`. It updates both previews and their download links in `resume.html`. You can select specific files when several versions exist:

```sh
python scripts/update_resume.py --resume My-Resume.docx --cover-letter My-Cover-Letter.docx
```

The `.env` file sets the document folder, output page, optional exact filenames, download filenames, and email subject. `RESUME_FILE=auto` and `COVER_LETTER_FILE=auto` keep the upload-and-run workflow. The script uses only Python's standard library; `requirements.txt` currently has no third-party packages to install. The generated `.venv/` folder stays local and is excluded from the site ZIP.

The original Word documents remain in `resume/`. By default, the resume downloads with its source filename and the cover letter downloads as `Jithin_C_Cover_Letter.docx`; both names can be changed in `.env`. Text on Home, About, and Contact is editorial copy; edit those pages if your broader profile details change.

Phone numbers are masked in page previews and on the Contact page. The call link opens a phone dialer; the downloadable Word files retain their original contact details. Email links open the visitor's mail app with a hiring inquiry subject prefilled.

The files in `images/` are empty placeholders. The site uses CSS and inline SVG for its visual elements.

## Portfolio experience

- Home introduces Jithin's platform engineering experience, an interactive AWS/Azure architecture explorer, and three featured public projects.
- The Projects page curates nine highlights, with direct GitHub links where a public repository is available. Projects can be filtered by cloud platforms, Kubernetes, DevSecOps, observability, and FinOps/SecOps.
- All pages include a light/dark switch. Light is the default; a visitor’s choice persists locally when browser storage is available.
- Navigation tabs stay visible on all screen sizes and wrap into rows on phones. Keyboard users can use Tab and Enter throughout; architecture provider tabs also support Left/Right, Home, and End.
- Architecture connections have a Pause motion control. Reduced-motion preferences disable animation automatically.
- Without JavaScript, navigation and all projects remain visible, and both cloud patterns include expandable text explanations.
- The Resume page offers print-friendly documents and retains the original Word downloads.

## Editing the architecture and automation story

The reference patterns and node explanations live in `index.html`. Each cloud panel contains HTML buttons with `data-node`, `data-title`, `data-purpose`, and `data-consideration` attributes. The visible `.node-tech` text supplies the technology label. When changing a node, update its matching text in `.architecture-fallback` too, so the no-JavaScript version stays accurate.

SVG paths declare their endpoints with `data-from` and `data-to`; these must match node IDs within the same panel. `js/architecture.js` handles provider switching, node selection, and motion. Layout and visual styling live in `css/style.css`. These are illustrative patterns, not diagrams of an employer deployment or claims that every service was used on a listed project.

The four-step automation workflow is editorial HTML on Home. Keep it grounded in the resume and documented projects; avoid adding unverified performance or cost-saving figures. Project filter categories are space-separated values in each project card’s `data-category` attribute. `js/site.js` provides filters, theme, print, and decorative entrance effects.

## Publish on GitHub Pages

1. Commit the six HTML pages, `css/`, `js/`, `.nojekyll`, and the downloadable `resume/` documents to your GitHub repository. The local Python script is only needed when refreshing document content.
2. In the repository’s **Settings → Pages**, choose **Deploy from a branch**, select your branch and **/(root)**, then save.
3. Open the URL GitHub provides after deployment. Relative links support both a user site and a project site such as `https://USERNAME.github.io/REPOSITORY/`.
4. After changing the Word files, run `python scripts/update_resume.py` locally and commit both the documents and updated `resume.html`.

Keep `.env`, `.venv/`, editor settings, and local ZIP files out of the published repository. No credentials or cloud accounts are needed by the portfolio. GitHub Pages serves the generated files; it does not execute the Python resume script. See [GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Check changes locally

Run `node --check js/site.js` and `node --check js/architecture.js`, then preview with the local server described above. Check all six pages at 320px, tablet, and desktop widths; try both themes, project filters, architecture tabs/nodes, Pause motion, keyboard navigation, and document downloads. Also check with JavaScript disabled and reduced motion enabled. Use the Resume page’s **Print documents** button to inspect the full printable content.
