# Wander Essentials

This is an independent storefront project. The site uses local HTML, CSS, JavaScript, fonts, images and catalog data. You can edit and browse it offline. No store account, API key or build step is required.

## Get the project in RStudio

Paste this line into the RStudio console.

```r
source("https://raw.githubusercontent.com/thenerdiestwanderer-cell/Store-Front/main/Store_Front_Run.R")
```

The launcher downloads GitHub `main` into a versioned folder under `~/Documents/Store-Front/`. It prints the paths to the RStudio project and homepage, opens `index.html` in your editor in RStudio and starts a browser preview. Look for **Standalone preview** above the homepage photo.

Each new download gets its own folder when the archive changes. Reopening an unchanged download uses its existing files, including your edits. Local edits stay on your computer until you commit and push them separately. A new version does not merge those edits.

## Edit and reopen offline

1. Open `Store-Front.Rproj` in the saved folder or in the extracted repository ZIP.
2. Open `index.html` in RStudio. Try changing the heading “Cool luggage tags for every adventure.” Save, then refresh the browser.
3. To preview this folder again without downloading anything, run the following command from the project console.

```r
source("Store_Front_Run.R")
```

If you have `httpuv`, the launcher serves this folder on `127.0.0.1`. Press Esc in RStudio to stop it. Otherwise the launcher opens the HTML file directly. You can also open `index.html` yourself without R. Keep its folders and files together.

## Where to edit

| File | Contents |
| --- | --- |
| `index.html` | Homepage, menus, page templates, contact address and blog posts |
| `catalog.js` | Product names, descriptions, prices in US cents, availability, image paths and collection membership |
| `store.css` | Brand colors, local fonts and custom styles |
| `theme.css` | Compiled base styles and layout utilities |
| `store.js` | Navigation, search, filtering, product views, saved bag and email drafts |
| `images/` and `fonts/` | Local media and font licenses |

## Before opening for orders

All 69 tags are in the saved catalog. Availability reflects the original public listing and is editable. The bag saves a list in the browser for the current site address. Contact prepares an email draft that the visitor can review and send from their own email app.

The preview has no checkout, payments, accounts, inventory sync, mailing list or order processing. It makes no external requests. Review the catalog, connect the services needed for sales, update the store policies and test those changes before launching. The content security policy in `index.html` currently blocks outgoing form submissions and network connections.

This repository does not control a domain, a hosting subscription or an existing store. Hosting and domain configuration are separate from the local project.
