# 1Pizza 365 — Sitemap & User Flow

- **Document:** Information Architecture and User Flows
- **Version:** 1.0
- **Status:** Approved baseline for Phase 1
- **Related documents:** [Requirements](./requirements.md), [Software Architecture](./architecture.md), [Wireframes](./wireframes.md)

## 1. Approved Product Decisions

The following decisions are approved for Phase 1:

1. The Home page contains brand introduction, combo, menu highlights, and contact sections.
2. Cart, Checkout, and Order Result are separate pages.
3. Product details use a dynamic page identified by `productId`.
4. Customers can place a demo order without signing in.
5. Phase 1 simulates checkout only; no cloud integration or real order submission.

## 2. Sitemap

```text
1Pizza 365
├── Home (/)
│   ├── Header / Primary navigation
│   ├── Hero
│   ├── Brand advantages
│   ├── Featured combos
│   ├── Pizza menu / category highlights
│   ├── About / brand story
│   ├── Contact form
│   └── Footer
├── Menu (/menu) [optional dedicated listing route]
│   ├── Category filters
│   ├── Product listing
│   └── Product cards
├── Product Detail (/product.html?productId={id})
│   ├── Product image
│   ├── Name, description, price
│   ├── Quantity selector
│   └── Add to cart
├── Cart (/cart.html)
│   ├── Cart item list
│   ├── Quantity controls
│   ├── Remove item
│   └── Subtotal / total
├── Checkout (/checkout.html)
│   ├── Customer information form
│   ├── Order summary
│   └── Demo confirmation
└── Order Result (/order-result.html)
    ├── Demo status
    ├── Reference code
    ├── Customer/order summary
    └── Continue shopping
```

The Home page is the primary landing page and includes the required marketing sections. A dedicated Menu route may be used for a complete catalogue; menu highlights on Home link to it. Product detail is a single reusable page whose content is selected by `productId`, not one HTML file per product.

## 3. Navigation Rules

- The brand logo links to Home.
- Main navigation links to Home sections or the dedicated Menu route.
- Product cards link to the dynamic Product Detail page with a valid `productId`.
- Add-to-cart updates cart state and the cart indicator.
- The cart indicator opens Cart.
- Cart can navigate to Checkout only when it contains at least one valid item.
- Checkout can return to Cart without losing cart state.
- Successful demo checkout navigates to Order Result.
- Order Result must handle missing or invalid result data gracefully; it must not fabricate a successful order.
- No sign-in gate is presented in Phase 1.

## 4. Primary User Flow — Browse and Buy

1. Visitor opens Home.
2. Visitor browses featured products or opens Menu.
3. Visitor filters products or opens a product detail page.
4. Visitor selects quantity and adds the product to Cart.
5. CartService updates the cart; the cart repository persists it.
6. Visitor may continue shopping or open Cart.
7. Visitor reviews items, adjusts quantities, or removes items.
8. Visitor proceeds to Checkout when the cart is valid and non-empty.

## 5. Checkout User Flow

1. Checkout loads the current cart and displays an order summary.
2. Visitor enters full name, phone number, and delivery address. Note is optional.
3. Visitor submits the form.
4. The application validates customer data and cart contents.
5. If validation fails, inline errors are shown and entered values are retained.
6. If validation succeeds, OrderService creates a local demo result with a unique reference.
7. The demo result is stored separately from cart persistence so Order Result can render after navigation or refresh.
8. The cart is cleared only after successful demo result creation.
9. Visitor is navigated to Order Result.
10. The result page clearly states that this is a demonstration; no real order was sent and no payment was taken.

## 6. Contact Flow

1. Visitor opens the Contact section on Home.
2. Visitor enters name, email, and message.
3. Client-side validation runs.
4. Invalid values produce inline errors while retaining input.
5. Valid input produces a clear demo acknowledgement. Phase 1 does not send email or persist the message to a cloud service.

## 7. Exceptional and Recovery Flows

| Condition | Expected behavior |
|---|---|
| Empty cart | Prevent checkout and provide a route back to Menu |
| Invalid or missing productId | Show a not-found state and a link to Menu |
| Invalid quantity | Reject the operation; quantity must be a positive integer |
| Existing product added again | Increase the existing cart line quantity rather than duplicating it |
| Invalid checkout data | Show field-level errors; retain entered values and cart |
| Malformed LocalStorage data | Recover safely; do not crash the page |
| Storage unavailable | Show a recoverable message or keep in-memory state for the current session |
| Repeated submit | Disable the submit action while processing and prevent duplicate demo results from the same submission |
| Direct access to Order Result | Show an unavailable-result state if no valid demo result exists |
| Browser refresh | Restore cart; restore the latest demo result when available |

## 8. Phase 1 / Phase 2 Boundary

Phase 1 includes catalogue browsing, product detail, cart, LocalStorage persistence, contact-form simulation, and demo checkout. Authentication, cloud database, cloud image storage, real order submission, payment, and admin management are deferred to Phase 2.

## 9. Acceptance Criteria

- All pages and major Home sections are represented in the sitemap.
- A visitor can navigate from Home to Product Detail, Cart, Checkout, and Order Result.
- Product detail is resolved by `productId`.
- Checkout does not require authentication.
- Cart state survives page navigation and refresh through the repository abstraction.
- Failed checkout never clears the cart.
- Successful checkout creates only a local demo result and clearly discloses its simulated status.
- Invalid or direct Order Result access does not claim a real order exists.
