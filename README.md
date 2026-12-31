# Wander Essentials

Standalone copy of the public storefront at [The Nerdiest Wanderer](https://thenerdiestwanderer.com/). It includes the 69 bag tags, collections, product photos, travel bags page, blog guides and contact page.

## Open GitHub main from RStudio

Paste this line into the R console and press Enter.

```r
source("https://raw.githubusercontent.com/thenerdiestwanderer-cell/Store-Front/main/Store_Front_Run.R")
```

Each run downloads a fresh copy of `main` into an R temporary folder and opens the storefront in your default browser. Keep R open while browsing. If the browser stays closed, paste the address printed in the console into your browser.

If you already have `httpuv`, R serves the site on your computer only. Press Esc in RStudio to stop it. Otherwise, R opens the local HTML file directly. The launcher does not install packages or overwrite a local checkout.

## Open locally

Download the repository ZIP, extract the whole folder and open `index.html` in a modern browser. Keep the folders together. No build or package installation is required.

If your browser restricts local files, run `python3 -m http.server 3000 --bind 127.0.0.1` in the extracted folder and visit [localhost:3000](http://localhost:3000/). Hash links let product and collection pages work from a subdirectory.

## Edit the store

- `index.html` contains the header, homepage, footer, page templates and promotional copy.
- `catalog.js` contains the collection lists and product records. Prices are in US cents. A product's local ID connects it to collections. Its handle and variant ID link it to Shopify.
- `store.js` handles navigation, product pages, search, filtering, sorting and the cart.
- `store.css` contains the colors, fonts and custom styles. `theme.css` is the compiled Tailwind stylesheet from the storefront.
- `images/` and `fonts/` contain the local assets. The font licenses are included alongside the fonts.

## What connects to Shopify

Browsing uses a snapshot. Prices, promotions and inventory do not update automatically. The source listed every item as sold out, so the Best Sellers section has no available items. Products link to the live store for current availability.

The cart keeps quantities in the browser and hands available variant IDs to Shopify for checkout. Account access and policies open the live store. The contact and newsletter forms post to Shopify when submitted and may require Shopify's verification. Test these on the intended domain before accepting real orders or messages.

This is a static frontend. It does not include the original Liquid templates, admin access, customer records, reviews app or payment processing. Changes in this repository leave the live Shopify theme untouched.
