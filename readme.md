# House of Hair — storefront and Netlify commerce backend

House of Hair is a static HTML/CSS/JavaScript storefront with Netlify Functions for its live catalogue, admin dashboard, custom requests, hosted Stripe checkout, order emails and PDF invoices. There is no front-end build step. Server credentials stay in Netlify environment variables and are never included in the browser bundle.

## Storefront redesign

The customer-facing homepage, shop, product detail, custom-order and gallery pages have been rebuilt with a responsive editorial layout. The homepage uses a full-viewport campaign hero, an adaptive transparent/hide-on-scroll header, category cards, client looks, featured products and a social-style photo grid. Product cards intentionally have no wishlist or quick-add controls. The footer newsletter form saves opted-in addresses to the existing customer records for admin campaigns. Original media paths are retained.

## What is included

- **Firebase / Firestore:** the live product catalogue, customer records, order records, custom requests, social links and sequential number counters. The first public catalogue request seeds Firestore with the products already in the site.
- **Admin dashboard:** sign-in with Firebase Authentication; sales and fulfilment overview; searchable orders with a full detail drawer; custom-order requests and uploaded reference photos; product create/edit/archive/delete tools; image galleries; customer lists and email campaigns; and editable footer social links.
- **Stripe:** server-created hosted Checkout Sessions, price validation against Firestore, persistent order records, webhook signature verification, payment-state updates and sequential `HOH-00001` order numbers.
- **Resend:** customer purchase confirmation, new-purchase admin alert, custom-request confirmation, new-custom-request admin alert, order-status updates, expired-checkout notice and admin-written customer campaigns. Campaigns are limited to customers who explicitly opt in, and every campaign email includes a signed unsubscribe link.
- **Newsletter:** footer signups are saved to the customer list with marketing consent so they can be reached through the existing admin email campaign tools.
- **Cloudinary:** signed browser uploads for product images and customer custom-order references. The Cloudinary API secret remains server-side.
- **PDF invoices:** a PDF is generated on request after Stripe confirms payment and is linked from the success page.

## Local development

Use Node.js 22 or newer.

```bash
npm install
cp .env.example .env
# Fill in the values in .env, then:
npm run dev
```

Open the local Netlify URL printed by the CLI (normally `http://localhost:8888`). Opening the HTML files directly or using `python -m http.server` is useful for a static preview, but it will not run Netlify Functions, admin sign-in, uploads or checkout.

## One-time service setup

### Firebase

1. Create a Firebase project and add a **Cloud Firestore** database.
2. In **Authentication → Sign-in method**, enable **Email/Password**.
3. Create the administrator account in **Authentication → Users**. The email must also be listed in `ADMIN_EMAILS` in Netlify.
4. In **Project settings → Service accounts**, generate a private-key JSON file. Keep it private. Add the values to Netlify using either `FIREBASE_SERVICE_ACCOUNT_JSON` (the full JSON value) **or** `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY`.
5. Copy the Firebase project's Web API key into `FIREBASE_API_KEY`; the admin sign-in endpoint uses Firebase's password sign-in API.
6. Firestore is accessed only by the Netlify Functions using the Admin SDK. This patch includes a deny-all client ruleset in `firestore.rules`; deploy it with `firebase deploy --only firestore:rules` from a folder where you have linked the Firebase project using the Firebase CLI. Admin SDK operations are not restricted by client security rules.

### Stripe

1. In Stripe, start with test mode and copy the secret key to `STRIPE_SECRET_KEY`.
2. Deploy the site once, then create a webhook endpoint at `https://YOUR-DOMAIN/api/stripe-webhook`.
3. Subscribe the endpoint to `checkout.session.completed`, `checkout.session.async_payment_succeeded` and `checkout.session.expired`.
4. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.
5. Optionally set `STRIPE_SHIPPING_AMOUNT_CENTS` to a flat shipping amount in cents. It defaults to `0`; as supplied, no shipping charge is added. This is a single flat amount per checkout, not a rate calculated from the customer's address.
6. Complete a test purchase and confirm that the order is visible in `/admin.html`, both purchase emails arrive, and the invoice PDF downloads from the success page. Switch to live Stripe keys and a live webhook only after testing.

The current catalogue and checkout use **USD** because the original storefront prices are displayed with `$`. Stripe Checkout Sessions are created in `usd`. Changing to another currency requires updating the display and server currency together.

### Resend

1. Create a Resend account and verify the domain you intend to send from.
2. Add `RESEND_API_KEY` and a verified sender such as `House of Hair <orders@yourdomain.com>` in `RESEND_FROM_EMAIL`.
3. Set `ADMIN_NOTIFICATION_EMAIL` to the inbox that should receive new purchase and custom-request alerts. If omitted, the first address in `ADMIN_EMAILS` is used.
4. Email templates are in `netlify/functions/lib/email-templates.js`. The admin email tab sends the subject and body entered by the administrator to the selected audience, one recipient at a time.

### Cloudinary

Create a Cloudinary account and set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`. The signing endpoint only returns a short-lived upload signature; the API secret is never sent to the browser. Customer reference uploads are limited in the interface to eight images, each up to 10 MB. Product uploads are limited in the dashboard to twelve files per upload action.

## Netlify environment variables

Set these under **Site configuration → Environment variables**. Use the same values locally in `.env` when running `netlify dev`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `FIREBASE_PROJECT_ID` | Yes, unless using service-account JSON | Firebase project ID |
| `FIREBASE_CLIENT_EMAIL` | Yes, unless using service-account JSON | Service account email |
| `FIREBASE_PRIVATE_KEY` | Yes, unless using service-account JSON | Service account private key; preserve or escape newlines as `\\n` |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Alternative | Entire service account JSON as one environment value |
| `FIREBASE_API_KEY` | Yes | Firebase Web API key for administrator sign-in |
| `ADMIN_EMAILS` | Yes | Comma-separated administrator email allowlist |
| `ADMIN_NOTIFICATION_EMAIL` | Recommended | Inbox for new purchase and custom-request alerts |
| `EMAIL_UNSUBSCRIBE_SECRET` | Yes for campaigns | Long random secret used to sign unsubscribe links |
| `STRIPE_SECRET_KEY` | Yes | Stripe secret key (`sk_test_…` before launch) |
| `STRIPE_WEBHOOK_SECRET` | Yes | Stripe endpoint signing secret (`whsec_…`) |
| `STRIPE_SHIPPING_AMOUNT_CENTS` | Optional | Flat shipping charge per order, in cents; default `0` |
| `RESEND_API_KEY` | Yes | Resend API key |
| `RESEND_FROM_EMAIL` | Yes | Verified sender address/name |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret |
| `SITE_URL` | Optional | Public site URL; Netlify's `URL` variable is used automatically when available |

Do not prefix private values with `VITE_`, `NEXT_PUBLIC_` or another browser-exposed variable convention. Never commit `.env` or service-account JSON files.

## Admin access and daily use

Visit `/admin.html` and sign in using the Firebase Authentication account you created. The account is accepted only when its email appears in `ADMIN_EMAILS`.

The **Orders** tab opens a detail drawer containing the order's number, timestamp, customer and delivery details, item photos, selected options, amounts, Stripe references and status history. Changing the status saves it to Firestore and sends the customer a Resend email. The dashboard reports when the email provider could not send the update.

The **Products** tab supports editing names, IDs, categories, prices, price labels, descriptions, product copy, specifications, option groups, availability and multiple image/video media items. New uploads are sent to Cloudinary. The **Customers & email** tab can send a written campaign to all opted-in customers, opted-in customers with delivered orders, opted-in customers with a selected order status, or one opted-in customer. The checkout and custom-request forms include an optional marketing consent checkbox. Campaigns include an unsubscribe link; order-related transactional emails continue even after a customer unsubscribes. The **Storefront** tab controls Instagram, Snapchat, TikTok and WhatsApp links shown in the footer.

## Routes

- `/api/store-data` — public catalogue and social settings
- `/api/create-checkout-session` — validates the current catalogue and creates Stripe Checkout
- `/api/stripe-webhook` — verifies Stripe events and updates payment state
- `/api/order-status` — verifies the Stripe session before showing confirmation details
- `/api/invoice` — creates a PDF invoice for a paid Stripe session
- `/api/unsubscribe` — verifies a signed unsubscribe link and updates the customer preference
- `/api/custom-order` — saves a custom request and sends the two notification emails
- `/api/newsletter` — saves a footer newsletter signup as a marketing-opted-in customer
- `/api/admin-auth`, `/api/admin-data`, `/api/admin-products`, `/api/admin-orders`, `/api/admin-email`, `/api/admin-settings` — protected admin endpoints
- `/api/cloudinary-signature` — returns scoped upload signatures

## Launch checks

- Confirm product names, prices, descriptions, options, image order and availability in the admin dashboard.
- Confirm shipping amount and delivery/returns/privacy policies before accepting live payments.
- Run a full Stripe test payment and a custom-order submission; check Resend delivery and a generated invoice.
- Add the real admin notification inbox and footer social handles.
- Replace test Stripe keys and the test webhook signing secret with the live credentials.
- Keep the Firebase service-account key, Stripe secret, Resend key and Cloudinary secret private.

## Supplied media

`images.js` and `media-manifest.json` refer to the site's original images and videos under `images/`. The ZIP supplied for this update did not contain the `images/` directory itself. Copy the original media folder into the deployed site so existing catalogue and gallery media paths resolve; new admin product uploads are stored in Cloudinary.
