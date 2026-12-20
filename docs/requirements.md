# 1Pizza 365 — Software Requirements Specification

- **Document:** Software Requirements Specification (SRS)
- **Version:** 1.0
- **Status:** Baseline for Phase 1
- **Product:** 1Pizza 365
- **Repository:** `dinhanh1991/project1.ver1.0-anhld150291`

## 1. Purpose

1Pizza 365 is a responsive pizza-commerce website with a brand landing page and a customer-facing ordering flow. The first release focuses on a complete frontend experience using HTML5, CSS3, and vanilla JavaScript ES modules. It must be structured so that a cloud backend can be integrated in Phase 2 without rewriting the core business rules.

## 2. Product Goals

1. Present the 1Pizza 365 brand, menu, promotions, and key selling points.
2. Let customers browse, filter, inspect, and add pizza products to a cart.
3. Preserve cart contents across page reloads using browser LocalStorage.
4. Validate checkout input and provide a clear demo order result in Phase 1.
5. Maintain readable, testable, and extensible code using SOLID, appropriate design patterns, and DRY.
6. Produce a deployable portfolio-quality project while preserving the course requirement to serve the website from the `public/` directory.

## 3. Scope

### 3.1 Phase 1 — Frontend and local persistence

**Included**
- Responsive landing page and product catalogue.
- Product category filtering and product detail presentation.
- Add, update quantity, and remove cart items.
- Cart subtotal and order summary calculations.
- LocalStorage persistence and cart restoration.
- Checkout form validation and local demo confirmation.
- Accessible semantic markup and responsive layouts.
- Testing, documentation, and deployment of the `public/` directory.

**Excluded**
- Real payment processing.
- Server-side order creation or customer data storage.
- Customer accounts and authentication.
- Admin dashboard and product management.
- Cloud image upload.
- Production delivery, inventory, tax, and shipping integrations.

Phase 1 checkout is a frontend demonstration only. It must not imply that a real order or payment has been submitted.

### 3.2 Phase 2 — Supabase integration

Planned capabilities, subject to a separate design and security review:
- Supabase Database for products, categories, customer profiles, orders, and order items.
- Supabase Storage for product and category images.
- Authentication if customer accounts are introduced.
- Row Level Security (RLS) and least-privilege policies.
- Server-side or trusted-backend validation for order creation and sensitive operations.

The Supabase service-role key must never be exposed in browser code. Client-side validation is for usability and is not a security boundary.

## 4. Actors

| Actor | Description |
|---|---|
| Guest customer | Browses products, manages a cart, and completes the Phase 1 demo checkout. |
| Future registered customer | Phase 2 actor; may manage profile and view their own orders after authentication is designed. |
| Future administrator | Phase 2 actor; may manage catalogue data through an authorized management interface. |

Phase 1 has no authentication or role-based access control.

## 5. Functional Requirements

### 5.1 Brand and navigation

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Display the site header and primary navigation. | Navigation links lead to the correct sections/pages; mobile navigation remains usable. |
| FR-02 | Display a hero/banner section with a primary call to action. | CTA leads to the menu or ordering area. |
| FR-03 | Present brand advantages. | The section displays four clear selling points. |
| FR-04 | Present combo offers (S/M/L). | Each offer shows its name, contents/description, and price. |
| FR-05 | Present pizza categories/types. | Category selection is clear and can lead to the relevant catalogue filter. |
| FR-06 | Provide a contact form. | Required fields are validated and feedback is accessible; no data is sent to a server in Phase 1. |
| FR-07 | Display footer information. | Footer contains relevant navigation and brand/contact information. |

### 5.2 Catalogue and cart

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-08 | Display the product catalogue. | Each product card shows at least name, image, price, and an ordering action. |
| FR-09 | Display product details. | A customer can inspect product description, image, price, and relevant options. |
| FR-10 | Filter products by category. | Selecting a category displays matching products; an all-products option restores the full list. |
| FR-11 | Add a product to the cart. | The selected product is added; an existing cart line is updated according to the product identity and selected options. |
| FR-12 | Change cart quantity. | Quantity changes update line totals and order subtotal; quantity cannot be less than one. |
| FR-13 | Remove a cart item. | The selected line is removed and totals are recalculated. |
| FR-14 | Display cart summary. | The cart shows item quantities, line totals, subtotal, and empty-cart state. |
| FR-15 | Complete the Phase 1 checkout demo. | Valid input produces a clear local confirmation; invalid input is rejected with field-level feedback. |
| FR-16 | Persist cart data in LocalStorage. | Cart changes are saved and can be read after a page reload. |
| FR-17 | Restore the cart on application startup. | A valid saved cart is restored; missing or malformed saved data is handled safely without breaking the page. |
| FR-18 | Validate user input. | Required fields, formats, and length constraints are checked; errors are associated with the relevant fields. |

### 5.3 Phase 2 requirements (planned)

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-19 | Persist submitted orders in the cloud. | An order is stored only after trusted validation and an authorized backend operation. |
| FR-20 | Manage customer profiles. | Authenticated customers can access only their own permitted profile data. |
| FR-21 | Store and serve catalogue images. | Images are served from appropriately configured storage with safe access policies. |
| FR-22 | Manage catalogue data. | Authorized administrators can create, update, and deactivate products/categories. |

FR-19 to FR-22 are not Phase 1 acceptance requirements.

## 6. Business Rules

1. A cart line must reference a valid product identifier.
2. Cart quantity must be a positive integer.
3. A product price used in a cart/order calculation must be a valid non-negative amount.
4. Line total = unit price × quantity.
5. Subtotal = sum of all line totals.
6. Changing quantity or removing a line must recalculate the summary.
7. The cart must have a defined empty state.
8. LocalStorage content is untrusted input: validate its shape and values before using it.
9. The browser is not an authority for final prices or order acceptance in Phase 2; the trusted backend must revalidate product availability and prices.
10. Phase 1 must clearly label checkout as a demonstration and must not collect or retain real payment credentials.

## 7. Non-functional Requirements

| ID | Quality attribute | Requirement |
|---|---|---|
| NFR-01 | Responsive design | Support mobile, tablet, and desktop layouts without horizontal overflow in normal use. |
| NFR-02 | Accessibility | Use semantic HTML, associated form labels, meaningful alt text, keyboard-operable controls, and visible focus states. |
| NFR-03 | Performance | Optimize image dimensions/formats and avoid unnecessary JavaScript work and oversized assets. |
| NFR-04 | Maintainability | Keep UI, business logic, persistence, and shared utilities in separate modules with clear responsibilities. |
| NFR-05 | Testability | Business rules should be testable without requiring DOM rendering or a live backend wherever practical. |
| NFR-06 | Reliability | Invalid or unavailable persisted data must not crash application startup. |
| NFR-07 | Compatibility | Use browser features supported by current evergreen browsers; document any required feature support. |
| NFR-08 | Security | Do not place secrets in frontend code; validate untrusted data and apply backend authorization in Phase 2. |
| NFR-09 | Usability | Provide clear loading, empty, success, and error states where relevant. |
| NFR-10 | Code quality | Apply SOLID, DRY, and design patterns pragmatically; avoid abstractions that add complexity without solving a real problem. |

## 8. Technical Constraints

- Frontend: HTML5, CSS3, vanilla JavaScript (ES modules).
- No frontend framework is required for Phase 1.
- Static source and deployable website remain under `public/`.
- Use Git for version control; repository default branch is currently `master`.
- LocalStorage is the Phase 1 cart persistence mechanism.
- Supabase is a planned Phase 2 integration, not a Phase 1 dependency.

## 9. Definition of Done

A feature is complete when:
1. Its acceptance criteria are met.
2. It works in the agreed desktop and mobile layouts.
3. Relevant edge cases and error states are handled.
4. No new console errors are introduced.
5. The code has been reviewed for responsibility boundaries, duplication, and dependency direction.
6. Relevant tests or documented manual test cases pass.
7. Documentation is updated where behavior or architecture changes.
8. The change is committed with a clear, focused commit message.

## 10. Open Decisions

The following details will be finalized during UI and data design rather than guessed in code:
- Exact product catalogue, product options, and prices.
- Final brand colors, typography, and imagery.
- Whether product detail uses a dedicated page, modal, or drawer.
- Exact contact and checkout fields.
- Phase 2 order workflow, authentication model, and RLS policies.
