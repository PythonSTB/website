# PythonSTB Website

Official website for PythonSTB — a full Python 3.12 interpreter for Android, with the built-in PipManager package manager and a large catalog of Android wheels for real devices and emulators.

Live at: https://pythonstb.github.io/website/

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local address in a browser. Local previews are served
from the root; the production build uses the `/website/` base path for
GitHub Pages.

## Build for production

```bash
npm run build
```

Output goes to `dist/`. GitHub Pages deployment is handled by the
`.github/workflows/deploy-pages.yml` Actions workflow on pushes to `main`.

## Contact

pythonstb@proton.me
