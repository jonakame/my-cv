
## Task 14 · Code Review (`index.html`, `css/style.css`, `js/script.js`)

### Three things the code does that I now understand
1. **Semantic structure and asset separation (`index.html`):** The HTML uses semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`) with a clear `h1`–`h3` hierarchy and links `css/style.css` in the `<head>` and `js/script.js` right before `</body>` without any inline styles or scripts.
2. **Theme variables and mobile responsiveness (`css/style.css`):** All colors are stored as CSS custom properties in `:root`, which makes updating the palette easy in one place, while `overflow-wrap: anywhere` and the `@media (max-width: 600px)` rule keep the layout readable on narrow phone screens.
3. **Dynamic DOM button creation (`js/script.js`):** After `DOMContentLoaded`, the script finds the `mailto:` link in the header, creates a `<button type="button">` element dynamically, inserts it right after the link, and uses `setTimeout` to revert `"Copied!"` back to `"Copy email"` after 2 seconds.

### One thing I had to look up
- **`navigator.clipboard.writeText()`:** I looked up how the browser's asynchronous Clipboard API copies text on user click and why a fallback method is useful when clipboard permissions differ across environments.
