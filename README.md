# SHOPPER — React clothing storefront

A frontend portfolio project that extends the original SHOPPER e-commerce application into a complete **demo shopping journey**. It keeps the original React/JavaScript stack and product images, with a revised responsive interface and functional browsing, bag, and checkout interactions.

**This is a demo.** There is no backend, real authentication, payment processing, fulfilment, or inventory service. Product names, prices, and shipping rules are sample data. Several original products share the same name. No actual purchase occurs.

## Run locally

Use Node.js 22 LTS or later with npm.

```bash
npm ci
npm start
```

Open http://localhost:3000. Run these commands inside the folder containing `package.json`.

```bash
npm run test:logic
npm test -- --watchAll=false
npm run build
```

`test:logic` uses Node's built-in test runner and requires no installed packages. The React integration tests and build require `npm ci` to finish first. The production build is generated in `build/`.

## Features

- Responsive home page, product cards, and Women/Men/Kids collections.
- Search by product name or category, with case-insensitive multiword matching.
- Price filtering and ascending/descending price or alphabetical sorting.
- Search, price and sorting reflected in the URL so results can be bookmarked.
- “Show more” pagination in the all-products collection.
- Product detail pages with a required size selection and quantity controls.
- Separate bag lines for each product/size combination.
- Add, increment, decrement, and remove bag items; live bag counter and totals.
- Persistent bag using localStorage, including validation of saved data.
- Graceful fallback when browser storage is corrupt or unavailable.
- Demo shipping: $8 below a $150 subtotal, free from $150; USD throughout.
- Native browser validation for checkout contact/address fields and the demo acknowledgement.
- Demo order confirmation; bag clears after checkout.
- The latest sample order survives refresh in the same tab via sessionStorage.
- Checkout contact/address input is never stored or sent to a server.
- Recovery pages for missing products and unknown routes.
- Labelled form controls, radio-based size selection, keyboard focus styles, skip link, and status announcements.
- No externally loaded fonts or new runtime dependencies.

The old nonfunctional signup screen has been replaced by a clear explanation of the demo. `/login` remains a compatibility route to that explanation. Account authentication is not claimed.

## Stack

React 19, JavaScript, React Router 7, Context API, plain CSS, and Create React App (`react-scripts`). The existing build tooling is retained to keep this upgrade focused.

## Project map

| Location | Responsibility |
| --- | --- |
| `src/App.js` | Route declarations and page composition |
| `src/components/Layout.jsx` | Navigation, search, footer, title updates, route focus |
| `src/components/UI.jsx` | Shared icons, cards, quantity controls, order summary |
| `src/pages/` | Home, catalogue, product, bag, checkout, confirmation, info and error pages |
| `src/content/ShopContext.jsx` | Shared bag state and persistence |
| `src/lib/shop.js` | Pure filtering, storage validation and money calculations |
| `src/lib/catalog.js` | Collection labels and descriptions |
| `src/component/Assets/all_product.js` | Original 36-product catalogue |
| `src/App.css` / `src/index.css` | Responsive styling and base accessibility styles |
| `tests/shop.test.mjs` | Dependency-free logic checks |
| `src/App.test.js` | React integration tests |

## Verification status for this delivery

- **Passed:** 11 dependency-free tests covering invalid saved data, variant merging, quantity limits, shipping thresholds, money arithmetic, search, combined filters, sorting, and storage recovery.
- **Passed:** JavaScript/JSX syntax parsing and relative import resolution across 20 source/test modules.
- **Passed:** Direct package dependency declarations match the lockfile.
- **Not run:** React integration suite, production build, and visual/browser checks. This workspace blocked npm dependency downloads (HTTP 403), and a usable browser executable was unavailable. Run the commands above locally before publishing or treating the project as release verified.

The integration suite covers size validation, saved bag interactions, missing products, catalogue controls and demo checkout with no retained contact details. These tests are supplied, not reported as passed.

## Deployment

Deploy only after local tests and the production build pass. Configure the host to serve `build/` and fall back to `index.html` for application routes. This archive contains `public/_redirects` for Netlify and `vercel.json` for Vercel. Hosting has not been performed or verified in this delivery. GitHub Pages would need an appropriate base URL and SPA fallback or a routing adjustment; simply pushing this source does not publish the app.

## Original assets and attribution

The clothing images and product data are retained from the supplied E-COMMERCE repository. Their presence does not establish a licence to redistribute them. Retain any original creator/tutorial attribution and confirm image permissions before public use. There is no new licence claim in this update.

## Learning and CV use

See `LEARNING_GUIDE.md` to understand the flow and make further changes. Describe work on a CV only after reviewing, running, and being able to explain it. Do not claim production payments, backend work, actual orders, or measured improvements that have not been demonstrated.
