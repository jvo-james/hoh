# House of Hair

A mobile-first storefront prototype for House of Hair. The visual direction is an independent beauty-label campaign: ink, acid lime and warm paper, oversized condensed headlines and full-bleed hair photography.

## Files

- `index.html` - homepage and client look gallery
- `shop.html` - searchable category catalogue
- `product.html` - product details, image gallery and option selectors
- `custom-order.html` - custom product request form
- `styles.css` - complete responsive visual system
- `script.js` - catalogue, variants, shopping bag and order-request interactions
- `images.js` - central image directory
- `images/` - add your own photos and video clips here

## Preview locally

Open `index.html` in a browser. No build step is required.

## Replace the photography

All image URLs live in `images.js`. Replace a URL with a local path such as `images/hero-campaign.jpg`. Keep the property names as they are. The homepage hero uses `hero`. Category photography uses `categories`. Product cards and detail galleries use `products`. Client photos use the arrays inside `looks`.

For bundle demonstration clips, add `.mp4` or `.webm` files in `images/` and set the corresponding value under `videos` in `images.js`. The product gallery detects video extensions and renders a video player.

The existing online image URLs are temporary references. Replace them with House of Hair's approved product and client photography before launch.

## Product information

Product names, prices, descriptions, textures, lengths and configurable options are stored near the top of `script.js` in the `products` array. Update the sample prices and product details to match the final catalogue.

## Orders and payments

The shopping bag is a front-end prototype and stores selections in browser local storage. The custom form prepares a formatted order request that the customer can copy. It does not yet submit to a server, send WhatsApp or email messages or process payments. Connect the preferred sales channel and payment provider before launch.
