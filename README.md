# localgov_base_croydon

Croydon sub theme using localgov_base.

This is a sub theme for croydon.gov.uk using localgov_base as its base theme.

## CSS

The theme uses plain CSS with custom properties, following the same approach as
localgov_base. There is no build step: edit the CSS files and clear the Drupal
cache.

| Path | Purpose |
| --- | --- |
| `css/base/variables.css` | Design tokens (colours, spacing, fonts, component variables) that override localgov_base. For a simple design change, change a token here first. |
| `css/base/font-face.css` | Croydon web fonts. |
| `css/components/*.css` | Component styles, named after the matching localgov_base files. |
| `css/layout/grid.css` | Overrides the localgov_base grid. |
| `css/legacy/*.css` | Styles converted from the former Sass/Bootstrap 4 build. They are loaded in the `base` library in their original cascade order, which matters. New work does not go here: these files are being tidied and folded into `css/components/`, and `css/legacy/bootstrap.css` is due to be removed. |

### Linting

Use Node 22 (an `.nvmrc` file is included), then from this directory:

```bash
npm install
npm run lint
npm run lint:fix
```

Stylelint ignores `css/legacy/` until those files have been tidied.

## Scripts

Theme maintenance scripts (including the template override audit) are documented in [scripts/README.md](scripts/README.md).

## Maintainers

This project is maintained by:

- Chris Stevens https://github.com/cjstevens78
- Matt Ozogolu https://github.com/MattOz-CDS
- Adnan Muhammad https://github.com/Adnan-cds
