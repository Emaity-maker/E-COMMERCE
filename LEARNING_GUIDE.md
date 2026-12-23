# Understanding this project

Start by running the app locally. Use browser developer tools to inspect the DOM, responsive layout, URL parameters and Application > Local Storage. Work through these steps before presenting the project in an internship interview.

## 1. Follow the page routes

Read `src/App.js`. React Router maps URLs to components. `/product/:productId` carries a URL parameter; ProductDetails looks up that ID in the catalogue. Missing IDs render a recovery page instead of dereferencing an undefined product.

Exercise: Add a simple delivery-information page with its own route and a footer link.

## 2. Follow one product from data to the screen

The original products live in `src/component/Assets/all_product.js`. Home and Catalog receive those products from ShopContext, and ProductCard renders each one using props.

Exercise: Add a distinct sample product name and a product-specific description; use that description on the detail page. Keep the data honest about its sample nature.

## 3. Understand state and derived values

ShopContext owns the cart. A line has `{ id, size, quantity }`. The combination of product ID and size identifies a line. The visible item count and totals are derived from this state rather than stored separately, avoiding inconsistent counters.

Exercise: Explain why a medium and a large of the same product should occupy different lines. Then add a test for adding the same variant twice.

## 4. Understand persistence

The context loads the initial cart once using a lazy useState initializer. An effect saves it after changes. `sanitizeCart` rejects unknown products, invalid sizes, and malformed quantities, merges duplicates, and caps quantities at 99. Storage access is wrapped because browsers can block it.

Exercise: Change the saved cart manually to invalid JSON, reload, and explain the recovery behaviour. Compare localStorage, sessionStorage and React state.

## 5. Understand search, filtering and sorting

Catalog reads `q`, `price`, and `sort` from URL search parameters. `filterProducts` combines those conditions and returns a new array. Sorting that new array preserves the original catalogue order.

Exercise: Bookmark a filtered search, reopen it, and explain why the controls can restore the result. Add a test for your own combination of filters.

## 6. Understand money calculations

`calculateTotals` converts prices into integer cents before arithmetic. Shipping costs $8 below a $150 subtotal and is free at or above the threshold. An empty bag has no shipping charge. All pages use the same totals function and USD formatter.

Exercise: Explain why JavaScript can produce surprising results for `0.1 + 0.2`. Test orders immediately below and at the free-shipping threshold.

## 7. Understand demo checkout

The browser validates the form before submission. Checkout creates an illustrative order summary, saves it in sessionStorage when possible, clears the bag and navigates to confirmation. The address and email fields are not read into that stored summary. No payment happens and no backend request is made.

Exercise: List what a real commerce backend would need to validate independently: trusted prices, stock, shipping, payment status and order ownership. Explain why browser storage is not a trusted source for real orders.

## 8. Understand responsive and accessible interfaces

Review the media queries in App.css. Product grids move from four columns to two, the mobile navigation appears, and the bag/checkout become single-column layouts. Size controls are native radio inputs, buttons have accessible names, and keyboard focus remains visible.

Exercise: Test at 360, 390, 768, 1024 and 1440 pixels. Complete a shopping flow with only the keyboard. Check visible focus, error messages, zoom at 200%, image loading and horizontal overflow. Do not claim accessibility conformance without a proper audit.

## 9. Run and explain the tests

Run `npm run test:logic`, `npm test -- --watchAll=false`, and `npm run build`. Identify a failure, reproduce it, explain its cause and fix it. The original default “learn React” test has been replaced with shopping interactions.

## A possible CV bullet after reviewing and verifying the work

“Developed and extended a React storefront with product search, category and price filtering, a persistent size-aware shopping bag, responsive layouts, and a validated demo checkout; added tests for cart and filtering logic.”

Edit that sentence to match the candidate’s actual contributions. Keep the repository README clear about demo functionality and acknowledge assistance or original tutorial material as appropriate.
