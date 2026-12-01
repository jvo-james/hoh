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

All uploaded media is local; the Unsplash and external hair-photo URLs from the previous image map have been removed.

- `images/clients/` — client portraits and finished looks
- `images/textures/` — wig and hair-texture close-ups
- `images/bundles/` — bundle sets and packaged product photos
- `images/colours/` — colour-range and braiding-hair shade photos
- `images/studio/` — remaining supplied studio details
- `images/videos/` — all 23 supplied video clips, re-encoded as web-friendly MP4
- `images/video-posters/` — compressed preview images for the video gallery

There are 39 supplied still images and 23 supplied video clips. Still images are compressed to WebP, generally resized to a maximum 2,200 px on the longest edge. Videos are re-encoded as H.264 MP4, capped at a 1,080 px longest edge, with fast-start metadata for web playback. Original filenames and their new descriptive paths are recorded in `MEDIA-MANIFEST.json`.

`images.js` is the central local image/video map. The gallery page reads the complete asset list from `window.HOH_IMAGES.gallery`.

## Product information and launch checks

Product descriptions, option lists and displayed prices are existing prototype content and should be reviewed by the business owner before launch. The shopping bag is browser-local only; the custom-order form prepares a request for the customer to copy. There is no backend order submission or payment integration in this static prototype.

Before taking live orders, connect an order inbox or WhatsApp flow, a payment provider, delivery/returns policies, privacy information and real social account links. Also confirm all client photographs and videos have permission for public website use.
