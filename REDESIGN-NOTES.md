# House of Hair storefront redesign

The storefront has been redesigned around a dark, editorial luxury direction with a lighter shopping catalogue and a simpler mobile experience.

## Main changes

- Rebuilt the homepage hero, category cards, inspiration photography, featured products and social gallery.
- Removed the announcement bar, homepage brand statement, testimonials and custom-order promotional block.
- Added the footer newsletter form and a Netlify Function that stores newsletter subscriptions in Firestore.
- Rebuilt the shop layout with clean category, availability and sorting controls. Product cards no longer include wishlist or quick-add controls.
- Rebuilt the product detail layout around a large media gallery, product options, availability and a clear add-to-bag action.
- Refined the custom-order page and added a working request submission flow with signed Cloudinary reference-photo uploads.
- Reworked the gallery into a responsive masonry layout.
- Added shared storefront data loading and a local catalogue fallback so shop and product pages can resolve the product catalogue.
- Added responsive header behaviour: transparent at the top of the homepage, opaque after scrolling, hidden while scrolling down and shown again while scrolling up.

## Important media note

The uploaded ZIP did not include the `images/` directory even though the original HTML, product records and media manifest refer to files inside it. To keep the redesigned pages from showing broken image links, the redesign currently uses editorial image placeholders from Unsplash for the homepage, category cards, gallery and missing product media.

These are not House of Hair customer photos or product photography. Before launch, replace the placeholders with the brand's own campaign, product and customer images. The `images.js` file contains the homepage and gallery image mapping. The live product catalogue should use real Cloudinary image URLs uploaded through the admin dashboard.

The original video files were also absent from the ZIP. The gallery therefore displays its available photo collection and does not attempt to play missing local videos.

## Existing commerce services

The redesign keeps the existing Netlify commerce functions and Stripe checkout flow in place. Test custom-order submissions, image uploads, newsletter subscriptions and a complete checkout in a Netlify environment with the required environment variables before deploying to production.
