# San Carnes Corporate Website

Lightweight, single-page informational website for San Carnes. Customer-facing content is in Colombian Spanish (`es-CO`); source code and technical documentation are in English.

## Local execution

The site is composed only of static HTML, CSS, and image assets. No build step, package manager, or runtime dependency is required.

If Python is available, run from the repository root:

```bash
python -m http.server 8080 --directory site
```

Open [http://localhost:8080](http://localhost:8080).

## Structure

- `site/index.html`: single-page website and approved informational content.
- `site/styles/tokens.css`: provisional Craft Halo colour and typography tokens.
- `site/styles/site.css`: responsive presentation and accessibility styles.
- `site/assets/brand/`: copied approved logo and favicon assets only.
- `site/site.webmanifest`: deployment-compatible browser metadata; no service worker or offline functionality.
- `Documentation/Branding/`: source brand documentation and reference assets, excluded from the deployable directory.

## Deployment

Publish the contents of `site/` to an approved static HTTPS host. Configure the host to serve `index.html` as the default document and preserve relative asset paths. Do not publish the repository root or `Documentation/` directory. Enable appropriate security headers at the hosting layer, including a restrictive Content-Security-Policy suitable for a site with no third-party scripts, and confirm HTTPS before publication.

Production publication requires IT Director review, Specialist 003 branding approval, and General Director authorization.

