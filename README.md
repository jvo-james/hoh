# House of Hair storefront

A responsive, multi-page storefront concept for House of Hair. Built with plain HTML, CSS and JavaScript. No build step or framework is required.

## Pages

- `index.html` - Homepage, category entry points, featured pieces and client looks
- `shop.html` - Catalogue with category filters and sorting
- `product.html` - Product details, option pickers and add-to-bag flow
- `custom-order.html` - Custom specification and customer request form
- `styles.css` - All styling and responsive layouts
- `script.js` - Product data, catalogue rendering, option selection and bag interactions
- `images.js` - Central image directory. Replace the URLs here to update images throughout the site

## Run locally

Open `index.html` in a browser, or run a local static server from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Replacing images

All image references are in `images.js`. Replace any URL with a relative path to an image in the `images/` folder, for example:

```js
hero: "images/hero-model.jpg"
```

The keys in `images.js` are used by the pages and should remain unchanged. Product gallery images can be replaced independently. Optional hand-play clips for the bundle galleries go in the `videos` section. Use `.mp4` or `.webm` paths there and the product gallery will display a playable video slide.

## Notes before launch

- The current photos are temporary remote image references. Replace them with House of Hair's approved client and product photography before publishing.
- The bag uses browser `localStorage` for the demo. It is not connected to inventory or payments.
- The custom form prepares a request summary that the customer can copy and send. Connect it to the business email, WhatsApp workflow or ecommerce backend before taking live orders.
- Prices are starting-price placeholders based on the figures provided. Confirm final product pricing and variants with the business before launch.
- Google Fonts and Font Awesome load from their public CDNs, so an internet connection is needed for those resources.
