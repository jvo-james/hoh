# House of Hair — storefront and complete media library

A mobile-first static storefront for House of Hair. The site has a homepage, product catalogue, product detail pages, a custom-order request form and a complete photo/video gallery.

## Preview locally

No build step is needed. Open `index.html` directly, or start a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Site pages

- `index.html` — campaign homepage, category links, featured products and client looks
- `shop.html` — category-filtered product catalogue
- `product.html` — product detail template with selectable options and media gallery
- `custom-order.html` — custom-order request builder
- `gallery.html` — every supplied photo and video, with category filters

## Supplied media

The product photos and videos used by the shop are stored directly in `images/` (not inside another media subfolder). `images.js` is the central media map. Keep the exact filenames and letter case shown there.

The current shop media includes 18 playable video files using the `.mp4` extension. These are encoded as H.264 video with browser-compatible pixel format and fast-start MP4 metadata. The product cards, product-page galleries, homepage look strips and full gallery use the actual video files; no video-poster images are used.

The original uploads with `.MOV` or uppercase `.MP4` extensions are retained as source files, but the website uses the lowercase, converted paths such as `images/a4.mp4`. Upload or deploy those converted `.mp4` files alongside the website. The current media mapping and inventory are recorded in `images.js` and `MEDIA-MANIFEST.json`.

## Product information and launch checks

Product descriptions, option lists and displayed prices are existing prototype content and should be reviewed by the business owner before launch. The shopping bag is browser-local only; the custom-order form prepares a request for the customer to copy. There is no backend order submission or payment integration in this static prototype.

Before taking live orders, connect an order inbox or WhatsApp flow, a payment provider, delivery/returns policies, privacy information and real social account links. Also confirm all client photographs and videos have permission for public website use.
