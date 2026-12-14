# Personal CV — Jona Kame

A semantic, responsive Curriculum Vitae (CV) web page presenting the professional profile, experience, education, and certifications of **Jona Kame**, Public Policy & EU Integration Expert. This project was built as part of the **Holberton School — Git & SCM Basics** curriculum to practice structured Git workflows, feature branching, Pull Requests, merge conflict resolution, and AI-assisted development.

## Live Website

View the published CV online: [https://jonakame.github.io/my-cv/](https://jonakame.github.io/my-cv/)

## Project Structure

    my-cv/
    ├── index.html          # Main semantic HTML5 CV page
    ├── content/
    │   └── cv.txt          # Plain-text source content of the CV
    ├── css/
    │   └── style.css       # Layout, typography, and section styling
    ├── js/
    │   └── script.js       # Client-side interactivity
    ├── scripts/
    │   └── stats.sh        # Bash utility script for repository/CV statistics
    ├── docs/
    │   ├── prompts.md      # Log of AI prompts and task outcomes
    │   ├── review.md       # Code and structure review notes
    │   └── structure.txt   # Documented project layout
    ├── .gitignore          # Excludes local/private files (e.g., private/)
    └── README.md           # Project overview and documentation

## How to View Locally

1. **Clone the repository:**

        git clone [https://github.com/jonakame/my-cv.git](https://github.com/jonakame/my-cv.git)
        cd my-cv

2. **Open the CV in your browser** using any of the following options:
   * **Direct open:** Double-click `index.html` or open it directly in any web browser.
   * **Local HTTP server (Python):**

         python3 -m http.server 8000

     Then open `http://localhost:8000` in your browser.
   * **VS Code Live Server:** Open the folder in VS Code and click **Go Live** in the bottom status bar.

## Tools & AI Agents Used

* **Languages & Web Standards:** Semantic HTML5, CSS3, JavaScript, and Bash shell scripting.
* **Version Control & Hosting:** Git and GitHub (feature branches, Pull Requests, and manual merge conflict resolution).
* **Development Environment:** Visual Studio Code running on Windows Subsystem for Linux (WSL / Ubuntu).
* **AI Coding Assistants:** Google Gemini and Anthropic Claude were used to scaffold sections, refine HTML/CSS structure, review code quality, and assist with Git workflows. Key prompts and outcomes are documented in `docs/prompts.md` and `docs/review.md`.
