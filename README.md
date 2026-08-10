# E-Commerce Platform

Full-stack e-commerce application built with Spring Boot and Angular, featuring a complete Stripe payment flow with webhook-driven order status updates.

> **Origin.** This project started as a six-person team capstone during the Java Full-Stack Developer program at Betacom Academy (Padova, 2026). This repository merges the team's two original repositories into a single project and preserves their **full commit history**, then continues development independently.
>
> Original team repositories:
> - Backend — https://github.com/BetacomAcademyPadova/ProgettoEcommerce_Betacome_Padova_2026
> - Frontend — https://github.com/BetacomAcademyPadova/FrontEnd_ECommerce_Padova_2026

---

## My contribution to the team project

I was responsible for the **payment module**, end to end:

- **Stripe integration** — PaymentIntent creation, euro-to-cents conversion, redirect-based payment flow with `return_url`
- **Webhook handling** — `StripeWebhookController` with signature verification, driving `markSucceeded` / `markFailed` order status transitions
- **Saved payment methods** — Stripe-native approach using Customers and CustomerSessions with `setup_future_usage`, rather than storing card data locally
- **Angular checkout** — `checkout` and `checkout-result` components using `@stripe/stripe-js`, Payment Element mounting under SSR, Angular Material, signals throughout (the app is zoneless)
- **Order flow** — `conferma-ordine` component chaining address selection → order creation → payment
- Multi-method support (card, Klarna, PayPal) with webhook-based status updates

Commits after 10 August 2026 are my own continued work and are not part of the team deliverable.

---

## Tech stack

| Layer | Technologies |
|---|---|
| Backend | Java 25, Spring Boot 4, Spring Data JPA, Maven |
| Database | PostgreSQL 18 |
| Payments | Stripe (PaymentIntents, Webhooks, Customers) |
| Frontend | Angular 22 (standalone components, SSR, zoneless), Angular Material, TypeScript |

## Repository structure

```
.
├── backend/     Spring Boot REST API — runs on :9090
└── frontend/    Angular application — runs on :4200
```

---

## Getting started

### Prerequisites

- JDK 25+
- Node.js 20+ and npm
- PostgreSQL 18
- A [Stripe](https://stripe.com) account in test mode, plus the [Stripe CLI](https://stripe.com/docs/stripe-cli)

### 1. Database

Create a database and run the schema script (`define.sql`, in the backend):

```bash
createdb ecommerce
psql -d ecommerce -f backend/define.sql
```

Name the database whatever you like, then set the matching connection details in `backend/src/main/resources/application.properties`.

### 2. Environment variables

The backend reads Stripe credentials from the environment — no keys are committed to this repository.

```bash
export stripe_pk=pk_test_...
export stripe_sk=sk_test_...
export stripe_webhook_secret=whsec_...
```

On Windows (PowerShell):

```powershell
$env:stripe_pk = "pk_test_..."
$env:stripe_sk = "sk_test_..."
$env:stripe_webhook_secret = "whsec_..."
```

### 3. Backend

```bash
cd backend
./mvnw spring-boot:run
```

The API is served at `http://localhost:9090/rest/`.

### 4. Webhook forwarding

In a separate terminal, forward Stripe events to the local server. The command prints the `whsec_` secret to use above.

```bash
stripe listen --forward-to localhost:9090/webhook/stripe
```

### 5. Frontend

```bash
cd frontend
npm install
ng serve
```

Open `http://localhost:4200`.

### Testing payments

Use Stripe's [test cards](https://stripe.com/docs/testing) — `4242 4242 4242 4242` with any future expiry and any CVC for a successful payment, `4000 0000 0000 0002` for a decline.

---

## Roadmap

Planned improvements beyond the original team deliverable:

- [ ] Migrate monetary values from `float` to `BigDecimal` / `numeric(10,2)`
- [ ] Persistent authentication that survives a page reload
- [ ] Seed scripts for lookup tables so environments are reproducible

---

## Credits

Originally built by a six-person team at Betacom Academy Padova (2026). Commit history in this repository preserves each contributor's authorship. Continued development by [@eli856](https://github.com/eli856).
