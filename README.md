# BharatAbode

A premium real estate landing page built with static HTML, Tailwind CSS, and vanilla JavaScript.

## Project Overview

`BharatAbode` is a modern, responsive property showcase website designed for high-end Indian real estate listings. It includes:

- hero section with search UI
- property listing cards generated with JavaScript
- filters for property type and price sorting
- mobile-friendly navigation and layout
- Tailwind CSS styling with custom color palette

## Project Structure

- `index.html` - main landing page markup
- `js/app.js` - property data, filtering, rendering, and UI behavior
- `src/style.css` - Tailwind input file
- `tailwind.config.js` - Tailwind configuration and custom theme
- `dist/output.css` - generated Tailwind CSS output
- `package.json` - build scripts and dev dependencies

## Required Tools

- Node.js and npm
- Tailwind CSS installed via `devDependencies`

## Setup Instructions

1. Open a terminal in the project root:

   ```bash
   cd c:\Users\vinit\OneDrive\Desktop\ViniD\vinit
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Build the Tailwind CSS file:

   ```bash
   npm run build
   ```

   This generates `dist/output.css` from `src/style.css`.

4. (Optional) Start automatic rebuilds while editing:

   ```bash
   npm run watch
   ```

## Run Locally

### Option 1: Open directly

Open `index.html` in your browser. If you have already built the CSS, the page will render correctly.

### Option 2: Use a local HTTP server

For best results, serve the project from a local HTTP server.

#### Using VS Code Live Server

- Install the Live Server extension
- Right-click `index.html` and choose **Open with Live Server**

#### Using Node.js `serve` (if installed)

```bash
npx serve .
```

#### Using Python

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Important Notes

- `dist/output.css` is generated from Tailwind; update it whenever `src/style.css` or the Tailwind config changes.
- The property listings are currently hard-coded in `js/app.js`; this project is static and does not require a backend.
- If you see stale styles after editing, rebuild with `npm run build` or restart the `watch` script.

## Customization

- Change the property data in `js/app.js`
- Update colors, fonts, and utility classes in `tailwind.config.js`
- Edit page markup in `index.html`

## Troubleshooting

- If `dist/output.css` is missing, run `npm run build`.
- If the page looks unstyled, ensure `index.html` references `./dist/output.css` and the CSS file exists.

## License

This project uses the `ISC` license defined in `package.json`. Feel free to customize the project and license as needed.
