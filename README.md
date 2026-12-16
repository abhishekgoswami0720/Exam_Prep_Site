# Exam Preparation site

Semester 3 study sites, one per subject. Each site is a single HTML file with notes, diagrams, PYQs, flashcards, quizzes, timed practice, a weak-topics tracker and a revision plan. Progress is saved in the browser (localStorage).

| Folder | Subject |
| --- | --- |
| `dld/` | Digital Logic Design (BCSG 0153) |
| `ml/`  | Machine Learning |

## Start the local server

You need Python (any 3.x). Open PowerShell in this folder and run:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser and pick a subject. Press `Ctrl+C` in PowerShell to stop the server.

Opening `dld/index.html` by double-clicking also works, but some browsers do not save progress for `file://` pages, so the server is the reliable way.

## Edit and rebuild

Each subject's page is built from the numbered parts in its `src/` folder:

- `p0_shell.html` – page head, header and tabs
- `p1_helpers.js` – diagram drawing helpers
- `p2_*.js`, `p3_*.js` – topic content, module by module
- `p4_bank.js` – question bank, flashcards, quiz questions
- `p5_app.js` – subject settings (course code, papers, exam pattern)

The design and the app code are shared by every subject, in `shared/`:

- `shared/style.css` – colours, fonts and layout
- `shared/app.js` – the views, progress, revision plan and timer

After editing a part, rebuild:

```powershell
python build.py        # every subject
python build.py ml     # one subject
```
