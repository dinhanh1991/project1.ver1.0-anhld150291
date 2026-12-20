# 1Pizza 365 — Software Architecture

- **Document:** Software Architecture
- **Version:** 1.0
- **Status:** Baseline for Phase 1
- **Architecture style:** Lightweight layered architecture with vanilla JavaScript ES modules
- **Related document:** [Requirements](./requirements.md)

## 1. Architecture Goals

1. Keep presentation, business rules, and persistence responsibilities separate.
2. Make business logic testable without depending on the DOM or LocalStorage.
3. Allow persistence to evolve from LocalStorage to a remote API/Supabase implementation with minimal impact on business services.
4. Keep the codebase understandable for a small project and a single developer.
5. Apply SOLID, DRY, and design patterns only where they solve a demonstrated design problem.

This is a lightweight architecture, not an attempt to reproduce the full complexity of a large enterprise framework.

## 2. Technology and Runtime

- HTML5 semantic markup.
- CSS3 using custom properties, Flexbox, and Grid.
- Vanilla JavaScript using native ES modules.
- Browser LocalStorage for Phase 1 cart persistence.
- Supabase is deferred to Phase 2.
- The website source remains under `public/`.

JavaScript modules are loaded with `type="module"`. Avoid introducing a build system unless a concrete requirement justifies it.

## 3. Logical Layers

### 3.1 Presentation layer

**Location:** `components/` and page-level UI modules.

Responsibilities:
- Render product cards, navigation, cart, and form feedback.
- Capture user interactions.
- Call application services.
- Update the view from service results or application events.

Rules:
- Must not calculate authoritative business totals independently.
- Must not read/write LocalStorage directly.
- Must not call Supabase directly.
- Must not contain duplicated business validation.

### 3.2 Application / business layer

**Location:** `services/`.

Responsibilities:
- Implement use cases such as listing products, adding cart items, changing quantity, removing items, and preparing a checkout.
- Enforce business rules and coordinate repositories.
- Return predictable results or throw documented domain/application errors.

Rules:
- Must not depend on DOM elements.
- Must not know whether data is stored in LocalStorage, memory, or a remote service.
- Receive dependencies through constructor/function parameters (manual dependency injection).

### 3.3 Data access layer

**Location:** `repositories/`.

Responsibilities:
- Define and implement data access operations.
- Isolate serialization, LocalStorage access, and future API calls.
- Validate and normalize data received from persistence boundaries.

Phase 1 implementations may include:
- `LocalStorageCartRepository`
- `StaticProductRepository` (or an in-memory/static-data repository)

Phase 2 may add remote implementations without moving persistence code into services or UI modules.

### 3.4 Shared utilities and configuration

**Location:** `utils/` and `config/`.

Responsibilities:
- Reusable pure helpers such as currency formatting and input normalization.
- Application configuration and dependency composition.
- Avoid placing business workflows in generic utility files.

### 3.5 Static data and models

**Location:** `data/` and optionally `models/`.

- Keep initial product catalogue data separate from rendering code.
- Prefer simple, validated data objects unless a model class provides meaningful behavior or invariants.
- Do not create classes solely to imitate Java or to satisfy a folder structure.

## 4. Proposed Directory Structure

Create files incrementally when implementation begins; do not create empty placeholder files.

```text
public/
├── index.html
├── assets/
│   ├── images/
│   │   ├── banners/
│   │   ├── pizzas/
│   │   └── icons/
│   └── fonts/
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
└── js/
    ├── main.js
    ├── config/
    │   └── create-app.js
    ├── data/
    │   └── products.js
    ├── components/
    │   ├── Navbar.js
    │   ├── ProductCard.js
    │   └── CartUI.js
    ├── services/
    │   ├── ProductService.js
    │   ├── CartService.js
    │   └── OrderService.js
    ├── repositories/
    │   ├── ProductRepository.js
    │   └── CartRepository.js
    ├── events/
    │   └── EventBus.js
    └── utils/
        ├── currency.js
        └── validation.js

docs/
├── requirements.md
└── architecture.md
```

The structure is a target map, not a mandate to create every file immediately. Add `factories/`, `strategies/`, or further modules only when a concrete use case needs them.

## 5. Dependency Direction

The intended dependency direction is:

```text
UI Components
     |
     v
Application Services
     |
     v
Repository Contracts / Expected Operations
     ^
     |
Repository Implementations
     |
     v
LocalStorage / Static Data / Future API
```

Composition happens at the application entry point (`config/create-app.js` or `main.js`): instantiate repository implementations, inject them into services, then provide services to UI components.

Business services must depend on the operations they need, not on browser storage APIs or a specific Supabase client.

## 6. SOLID Application Guidelines

### S — Single Responsibility Principle

Each module should have one cohesive reason to change.

Examples:
- `CartService`: cart use cases and cart business rules.
- `CartRepository`: cart persistence and serialization.
- `CartUI`: rendering cart state and handling cart-related UI interactions.
- `currency.js`: currency formatting only.

Do not create one large module that handles rendering, calculations, storage, and checkout.

### O — Open/Closed Principle

Prefer extension points when a real variation is expected.

Example: introduce a separate repository implementation for remote cart/order data rather than adding LocalStorage-versus-Supabase conditionals throughout the service layer.

Do not add plugin registries or generic extension frameworks without a real second implementation or use case.

### L — Liskov Substitution Principle

When multiple implementations fulfill the same repository contract, each must preserve the expected behavior, input/output shape, and error semantics.

Example: a LocalStorage cart repository and a future remote cart repository must both satisfy the operations expected by CartService. Do not claim substitutability if one implementation silently changes the meaning of an operation.

### I — Interface Segregation Principle

JavaScript does not require Java-style interface declarations. Express small contracts through the operations a consumer actually needs.

Example: a service that only reads products should receive a read-only product repository capability rather than a large object containing unrelated admin mutation methods.

### D — Dependency Inversion Principle

High-level business services must not instantiate or directly depend on low-level browser or vendor APIs.

Inject repository dependencies into services. Keep concrete dependency creation in the composition root.

## 7. Design Patterns

Use patterns to address concrete needs; do not use them as decoration.

| Pattern | Planned use | When to introduce |
|---|---|---|
| Repository | Isolate product/cart/order data access. | From the first persistence-backed use case. |
| Dependency Injection | Supply repository implementations to services. | At application composition time. |
| Observer / Pub-Sub | Notify independent UI regions that cart state changed. | When multiple components need the same state change without direct coupling. |
| Strategy | Encapsulate interchangeable pricing, discount, or delivery calculations. | Only when at least two real algorithms/variants exist. |
| Factory | Centralize creation of objects with meaningful configuration/variation. | Only when construction logic becomes non-trivial or has multiple variants. |
| Module pattern | Encapsulate code using ES module boundaries. | Throughout the application. |

Do not introduce a pattern merely because it appears in this document. The simplest design that satisfies the requirement is preferred.

## 8. DRY and Code Reuse

- Keep each business rule in one authoritative place.
- Reuse pure helpers for genuinely shared formatting and validation rules.
- Avoid copying price/quantity calculations into UI components.
- Share markup/rendering helpers only when the abstraction remains clear.
- Do not force unrelated code into a generic helper just because two snippets look similar.
- Prefer clear duplication over a premature abstraction that hides intent; refactor when the duplication represents the same rule or responsibility.

## 9. Error Handling and Data Boundaries

- Treat LocalStorage and future API responses as untrusted input.
- Handle unavailable storage, malformed JSON, missing fields, and invalid values.
- Keep user-facing messages in the presentation layer; services should return meaningful results/errors without manipulating the DOM.
- Avoid silently swallowing errors.
- Do not expose stack traces or internal implementation details to customers.
- Phase 2 must revalidate prices, product availability, permissions, and order data on a trusted backend.

## 10. State Management

Phase 1 cart state is managed through CartService:
1. UI calls a cart use case.
2. CartService validates the requested operation and updates the in-memory cart state.
3. CartRepository persists the resulting state.
4. CartService returns the updated state or publishes a cart-changed event when event-based coordination is needed.
5. UI renders the returned/current state.

Avoid maintaining separate, conflicting cart totals or item quantities in multiple UI components.

## 11. Testing Strategy

- Unit-test pure business rules such as quantity validation and subtotal calculation.
- Test CartService with a fake/in-memory repository.
- Test LocalStorage repository behavior with valid, missing, malformed, and unavailable storage cases.
- Test UI behavior for empty cart, populated cart, quantity changes, removal, and form errors.
- Perform responsive and keyboard-navigation checks.
- Phase 2 adds integration tests for Supabase access policies, authorization, and trusted order creation.

## 12. Phase 2 Evolution

When Supabase is introduced:
- Add remote repository implementations or API adapters behind the existing service-facing contracts.
- Keep Supabase client setup in a dedicated infrastructure/configuration module.
- Never expose the service-role key in frontend code.
- Enable and test Row Level Security for tables containing user-owned or privileged data.
- Revalidate order totals and product availability in a trusted environment.
- Review authentication, storage policies, error handling, and data migration before release.

## 13. Architecture Decision Record

| Decision | Rationale |
|---|---|
| Vanilla JavaScript ES modules | Fits course scope and provides explicit module boundaries without framework overhead. |
| Lightweight layered architecture | Separates UI, business logic, and persistence while remaining manageable for a small project. |
| Manual dependency injection | Makes dependencies explicit without adding a container/framework. |
| LocalStorage for Phase 1 cart | Supports persistence without a backend; isolated behind a repository. |
| Supabase deferred to Phase 2 | Allows frontend behavior and contracts to stabilize before cloud integration. |
| Pragmatic SOLID and patterns | Improves maintainability without overengineering. |
| Keep deployment source under `public/` | Preserves the course/repository deployment requirement. |
