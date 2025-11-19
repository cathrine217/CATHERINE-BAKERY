...existing code...
# Catherine Bakery — Project README

Short description
- Static website for Catherine Bakery (HTML, CSS, JavaScript).
- Product images are configurable via a JSON mapping (`assets/images.json`) and an image manager page (`Pages/Manage images.html`).
- Main stylesheet: `CSS/style.css` — ensure each HTML page links to this path (pages in `Pages/` should use `../CSS/style.css`).

Quick start (run locally)
1. Open the project folder in Visual Studio Code.
2. Install and use Live Server (recommended) or open `index.html` directly in a browser.
   - Live Server: right-click `index.html` → "Open with Live Server".
3. Navigate the pages; use the Products page to view items.

Project structure (important files)
- CSS/style.css — main stylesheet, image sizing and theme variables.
- Pages/validation.js (or script.js) — product data, site logic, and `loadImageMap()` to read `assets/images.json`.
- Pages/products.html — product listing and "Manage Product Images" panel.
- Pages/Manage images.html — browser UI to preview local images and build the mapping JSON.
- assets/images.json — image mapping file (create this).
- assets/products/ — folder to store product image files (create this).

Product images workflow
1. Place product image files inside `assets/products/` (create the folder if missing).
2. Create or update `assets/images.json` with mappings of product id or name to an image path:
   ```json
   {
     "1": "assets/products/chocolate-cake.jpg",
     "Chocolate Cake": "assets/products/chocolate-cake.jpg"
   }
   ```
3. The site attempts to load `assets/images.json` at runtime and will override the `image` property in the products array when a match is found.
4. On the Products page click "Reload Mappings" to refresh images without a full page reload, or refresh the browser.

Using the Image Manager page
- Open `Pages/Manage images.html` in the browser.
- Add product id and choose a local image to preview — the page builds a mapping and allows copying JSON to the clipboard.
- After exporting paste the JSON into `assets/images.json` in the project, and copy the image files to `assets/products/`.

Image sizing
- Product images are set to medium size with responsive breakpoints in `CSS/style.css`.
- Modal and preview thumbnails have separate responsive sizes.

Development notes & tips
- Ensure every HTML page references the stylesheet with the correct relative path:
  - Root pages: `<link rel="stylesheet" href="CSS/style.css">`
  - Pages inside `Pages/`: `<link rel="stylesheet" href="../CSS/style.css">`
- Keep image filenames URL-safe (lowercase, hyphens, no spaces) to avoid path issues.
- Use the browser console (F12) to view errors (missing files, JSON parse issues).
- The image manager previews files locally only; it does not upload files to the project — you must copy files into `assets/products/`.

References
- MDN Web Docs — HTML, CSS, JavaScript reference and guides: https://developer.mozilla.org/
- CSS-Tricks — CSS patterns & examples: https://css-tricks.com/
- JavaScript.info — Modern JavaScript tutorial: https://javascript.info/
- Font Awesome — Icons used across the site: https://fontawesome.com/
- Google Fonts — Web fonts: https://fonts.google.com/
- Live Server (VS Code extension) — Serve site locally: https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer
- Unsplash — Free high-quality images: https://unsplash.com/
- Pexels — Free stock photos: https://www.pexels.com/
- Object-fit and responsive image guidance: https://css-tricks.com/almanac/properties/o/object-fit/

Troubleshooting
- Images not appearing:
  - Confirm `assets/images.json` exists and contains correct paths.
  - Confirm files exist at `assets/products/<filename>`.
  - Check browser console for 404 or JSON parse errors.
- Styles not applied:
  - Verify `<link>` href path to `CSS/style.css` is correct relative to the HTML file.
- If `loadImageMap()` doesn't run, ensure `Pages/validation.js` is included and that network requests are not blocked by the browser (CORS/file protocol when not using a server).

License & attribution
- Verify licenses for any third-party images or assets used.
- Consider adding a LICENSE file (e.g., MIT) if publishing the code.

Contact / editing
- Edit files using VS Code. Update `Pages/validation.js` to add or change product entries.
- After editing `assets/images.json` and copying images, use the Products page "Reload Mappings" button or refresh the page to see changes.

...existing code...
```// filepath: c:\Users\RC_Student_Lab\OneDrive - ADvTECH Ltd\Desktop\CATHERINE BAKERY\README.md
...existing code...
# Catherine Bakery — Project README

Short description
- Static website for Catherine Bakery (HTML, CSS, JavaScript).
- Product images are configurable via a JSON mapping (`assets/images.json`) and an image manager page (`Pages/Manage images.html`).
- Main stylesheet: `CSS/style.css` — ensure each HTML page links to this path (pages in `Pages/` should use `../CSS/style.css`).

Quick start (run locally)
1. Open the project folder in Visual Studio Code.
2. Install and use Live Server (recommended) or open `index.html` directly in a browser.
   - Live Server: right-click `index.html` → "Open with Live Server".
3. Navigate the pages; use the Products page to view items.

Project structure (important files)
- CSS/style.css — main stylesheet, image sizing and theme variables.
- Pages/validation.js (or script.js) — product data, site logic, and `loadImageMap()` to read `assets/images.json`.
- Pages/products.html — product listing and "Manage Product Images" panel.
- Pages/Manage images.html — browser UI to preview local images and build the mapping JSON.
- assets/images.json — image mapping file (create this).
- assets/products/ — folder to store product image files (create this).

Product images workflow
1. Place product image files inside `assets/products/` (create the folder if missing).
2. Create or update `assets/images.json` with mappings of product id or name to an image path:
   ```json
   {
     "1": "assets/products/chocolate-cake.jpg",
     "Chocolate Cake": "assets/products/chocolate-cake.jpg"
   }
   ```
3. The site attempts to load `assets/images.json` at runtime and will override the `image` property in the products array when a match is found.
4. On the Products page click "Reload Mappings" to refresh images without a full page reload, or refresh the browser.

Using the Image Manager page
- Open `Pages/Manage images.html` in the browser.
- Add product id and choose a local image to preview — the page builds a mapping and allows copying JSON to the clipboard.
- After exporting paste the JSON into `assets/images.json` in the project, and copy the image files to `assets/products/`.

Image sizing
- Product images are set to medium size with responsive breakpoints in `CSS/style.css`.
- Modal and preview thumbnails have separate responsive sizes.

Development notes & tips
- Ensure every HTML page references the stylesheet with the correct relative path:
  - Root pages: `<link rel="stylesheet" href="CSS/style.css">`
  - Pages inside `Pages/`: `<link rel="stylesheet" href="../CSS/style.css">`
- Keep image filenames URL-safe (lowercase, hyphens, no spaces) to avoid path issues.
- Use the browser console (F12) to view errors (missing files, JSON parse issues).
- The image manager previews files locally only; it does not upload files to the project — you must copy files into `assets/products/`.

References
- MDN Web Docs — HTML, CSS, JavaScript reference and guides: https://developer.mozilla.org/
- CSS-Tricks — CSS patterns & examples: https://css-tricks.com/
- JavaScript.info — Modern JavaScript tutorial: https://javascript.info/
- Font Awesome — Icons used across the site: https://fontawesome.com/
- Google Fonts — Web fonts: https://fonts.google.com/
- Live Server (VS Code extension) — Serve site locally: https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer
- Unsplash — Free high-quality images: https://unsplash.com/
- Pexels — Free stock photos: https://www.pexels.com/
- Object-fit and responsive image guidance: https://css-tricks.com/almanac/properties/o/object-fit/

Troubleshooting
- Images not appearing:
  - Confirm `assets/images.json` exists and contains correct paths.
  - Confirm files exist at `assets/products/<filename>`.
  - Check browser console for 404 or JSON parse errors.
- Styles not applied:
  - Verify `<link>` href path to `CSS/style.css` is correct relative to the HTML file.
- If `loadImageMap()` doesn't run, ensure `Pages/validation.js` is included and that network requests are not blocked by the browser (CORS/file protocol when not using a server).

License & attribution
- Verify licenses for any third-party images or assets used.
- Consider adding a LICENSE file (e.g., MIT) if publishing the code.

Contact / editing
- Edit files using VS Code. Update `Pages/validation.js` to add or change product entries.
- After editing `assets/images.json` and copying images, use the Products page "Reload Mappings" button or refresh the page to see changes.


Authors
- Catherine Bakery — Project owner / content owner
- RC_Student_Lab — Primary developer (code, scripts, styles)
- Contributors:
  - Jane Doe — Frontend design & assets (replace with real name)
  - John Smith — Testing & QA (replace with real name)



