# 1Pizza 365 — Low-Fidelity Wireframes

- **Document:** Page Structure and Responsive Wireframes
- **Version:** 1.0
- **Status:** Draft for review
- **Scope:** Phase 1
- **Related documents:** [Requirements](./requirements.md), [Software Architecture](./architecture.md), [Sitemap & User Flow](./sitemap-user-flow.md)

## 1. Wireframe Principles

- Define content hierarchy and interaction placement before visual styling.
- Use semantic HTML landmarks: header, nav, main, section, article, form, and footer.
- Desktop uses a centered content container and responsive grid.
- Mobile uses a single-column layout, compact navigation, and full-width primary actions.
- Reuse the same header, footer, product card, price display, and form-field patterns.
- This is a low-fidelity structural draft; final colors, typography, imagery, and spacing belong to the Design System stage.

## 2. Shared Header

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│  1PIZZA 365       Home   Menu   Combos   About   Contact       Cart ( 0 )  │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────────┐
│  1PIZZA 365       [Cart 0] [Menu] │
└──────────────────────────────────┘
```

The mobile menu opens/closes accessibly and exposes the same navigation destinations.

## 3. Home Page

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                     │
├────────────────────────────────────────────────────────────────────────────┤
│ HERO                                                                       │
│ [Headline + supporting copy + CTA]                 [Hero image]            │
├────────────────────────────────────────────────────────────────────────────┤
│ BRAND ADVANTAGES                                                           │
│ [Advantage 1]       [Advantage 2]       [Advantage 3]       [Advantage 4]  │
├────────────────────────────────────────────────────────────────────────────┤
│ FEATURED COMBOS                                                            │
│ [Combo S card]              [Combo M card]              [Combo L card]     │
├────────────────────────────────────────────────────────────────────────────┤
│ PIZZA MENU / CATEGORY HIGHLIGHTS                                           │
│ [Category filters]                                                          │
│ [Pizza card]             [Pizza card]             [Pizza card]              │
│ [Pizza card]             [Pizza card]             [Pizza card]              │
│ [View full menu CTA]                                                        │
├────────────────────────────────────────────────────────────────────────────┤
│ ABOUT / BRAND STORY                                                        │
│ [Image]                                      [Story + supporting content]  │
├────────────────────────────────────────────────────────────────────────────┤
│ CONTACT                                                                    │
│ [Contact details]                           [Name / Email / Message / CTA] │
├────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                     │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ HEADER                       │
├──────────────────────────────┤
│ HERO                         │
│ Headline                     │
│ Supporting copy              │
│ [Primary CTA]                 │
│ [Hero image]                 │
├──────────────────────────────┤
│ BRAND ADVANTAGES             │
│ [Advantage 1]                │
│ [Advantage 2]                │
│ [Advantage 3]                │
│ [Advantage 4]                │
├──────────────────────────────┤
│ FEATURED COMBOS              │
│ [Combo S card]               │
│ [Combo M card]               │
│ [Combo L card]               │
├──────────────────────────────┤
│ PIZZA MENU                   │
│ [Horizontal category list]   │
│ [Pizza card]                 │
│ [Pizza card]                 │
│ [Pizza card]                 │
│ [View full menu]             │
├──────────────────────────────┤
│ ABOUT                        │
│ [Image]                      │
│ [Story]                      │
├──────────────────────────────┤
│ CONTACT                      │
│ [Name]                       │
│ [Email]                      │
│ [Message]                    │
│ [Submit]                     │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
```

## 4. Menu Page

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                     │
├────────────────────────────────────────────────────────────────────────────┤
│ Menu title + short introduction                                            │
│ [All] [Classic] [Seafood] [Vegetarian] [Spicy]                              │
│                                                                            │
│ [Product card]       [Product card]       [Product card]                   │
│ [Product card]       [Product card]       [Product card]                   │
├────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                     │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ HEADER                       │
├──────────────────────────────┤
│ Menu title                   │
│ [Horizontal category chips]  │
│ [Product card]               │
│ [Product card]               │
│ [Product card]               │
│ [Product card]               │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
```

## 5. Product Detail Page

Route: `product.html?productId={id}`

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                     │
├────────────────────────────────────────────────────────────────────────────┤
│ Breadcrumb: Home / Menu / Product                                          │
│                                                                            │
│ [Large product image]       Product name                                   │
│                              Description                                   │
│                              Price                                         │
│                              [ - ] [ 1 ] [ + ]                             │
│                              [Add to cart]                                 │
│                              [Continue browsing]                           │
├────────────────────────────────────────────────────────────────────────────┤
│ Related products                                                           │
├────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                     │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ HEADER                       │
├──────────────────────────────┤
│ Breadcrumb                   │
│ [Product image]              │
│ Product name                 │
│ Description                  │
│ Price                        │
│ [ - ] [ 1 ] [ + ]             │
│ [Add to cart]                │
│ Related products             │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
```

If `productId` is missing or unknown, show a not-found message and a link back to Menu.

## 6. Cart Page

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                     │
├────────────────────────────────────────────────────────────────────────────┤
│ Your cart                                                                   │
│ [Image] Product name       [ - ] [Qty] [ + ]       Unit price    [Remove]  │
│ [Image] Product name       [ - ] [Qty] [ + ]       Unit price    [Remove]  │
│                                                                            │
│ [Continue shopping]                               Subtotal                 │
│                                                   Total                    │
│                                                   [Proceed to checkout]    │
├────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                     │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ HEADER                       │
├──────────────────────────────┤
│ Your cart                    │
│ [Image] Product name         │
│         Unit price           │
│         [ - ] [Qty] [ + ]    │
│         [Remove]             │
│ [Image] Product name         │
│         Unit price           │
│         [ - ] [Qty] [ + ]    │
│         [Remove]             │
│ [Continue shopping]          │
│ Subtotal                     │
│ Total                        │
│ [Proceed to checkout]        │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
```

Empty state: explain that the cart is empty and provide a prominent link to Menu. Checkout action is unavailable in this state.

## 7. Checkout Page

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                     │
├────────────────────────────────────────────────────────────────────────────┤
│ Checkout                                                                   │
│                                                                            │
│ CUSTOMER FORM                              ORDER SUMMARY                   │
│ [Full name]                                Product x quantity              │
│ [Phone]                                    Product x quantity              │
│ [Delivery address]                         Subtotal                        │
│ [Optional note]                            Total                           │
│ [Confirm demo order]                                                       │
│                                                                            │
│ Notice: This is a demo checkout. No real order or payment is submitted.    │
├────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                     │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ HEADER                       │
├──────────────────────────────┤
│ Checkout                    │
│ ORDER SUMMARY               │
│ Product x quantity          │
│ Subtotal / Total            │
│ CUSTOMER INFORMATION        │
│ [Full name]                 │
│ [Phone]                     │
│ [Delivery address]          │
│ [Optional note]             │
│ [Confirm demo order]        │
│ Demo-only notice            │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
```

Validation errors appear next to their fields and are announced accessibly. Preserve entered values after validation failure.

## 8. Order Result Page

### Desktop and Mobile
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                     │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│                         [Demo completion indicator]                       │
│                         Demo checkout completed                            │
│                         Reference: DEMO-...                                │
│                         Order summary                                     │
│                         Total amount                                      │
│                                                                            │
│        Important: This is a simulation. No real order was sent.            │
│                         [Continue shopping]                               │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                     │
└────────────────────────────────────────────────────────────────────────────┘
```

When no valid result is available, show an unavailable-result state and a link to Home or Menu. Never fabricate a successful order.

## 9. Contact Form

Fields: name, email, message. Show required-field and email-format errors inline. Phase 1 provides a simulated acknowledgement only; no email is sent and no cloud record is created.

## 10. Responsive Behavior

- Desktop: multi-column product grids and two-column Product Detail, Cart, and Checkout layouts where appropriate.
- Tablet: reduce grid columns and allow navigation to adapt without horizontal overflow.
- Mobile: single-column content, stacked forms and summaries, horizontally scrollable category chips, and large touch targets.
- At all widths: no horizontal page overflow; preserve readable text, visible focus states, keyboard access, and clear error messages.

## 11. Review Checklist

- [ ] Home contains all required sections.
- [ ] Header navigation is consistent across pages.
- [ ] Product Detail resolves by `productId`.
- [ ] Cart has empty and populated states.
- [ ] Checkout has validation and demo-only disclosure.
- [ ] Order Result has success and unavailable states.
- [ ] Desktop and mobile layouts are defined.
- [ ] No Phase 2 authentication, cloud, payment, or admin screens are included.
