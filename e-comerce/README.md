# E-commerce application

`e-comerce` is the repository's full-stack application. It pairs an Express/Mongoose server with a React/Redux client. The server also hosts the production client build, accepts authenticated image uploads to the local filesystem, exposes PayPal and Google Maps configuration values, and runs an in-memory Socket.IO support chat.

> This guide documents the code that is present. It does not claim cloud image storage, Stripe processing, order returns, or deployed infrastructure because those are not implemented in this folder.

## Contents

- [Quick start](#quick-start)
- [Configuration](#configuration)
- [Architecture](#architecture)
- [Application flows](#application-flows)
- [Capabilities and roles](#capabilities-and-roles)
- [Folder guide](#folder-guide)
- [Operations and safeguards](#operations-and-safeguards)

## Quick start

### Prerequisites

- Node.js and npm
- A reachable MongoDB instance (a local fallback URI is configured)
- A PayPal client ID only when exercising the PayPal checkout flow
- A Google Maps API key only when using the map screen
- Mailgun credentials only when using the payment-confirmation email path

### Install and run

Open two terminals from this directory.

```bash
# Terminal 1: API server and Socket.IO server
npm install
npm start
```

```bash
# Terminal 2: React development server
cd frontend
npm install
npm start
```

The frontend development package proxies requests to `http://127.0.0.1:5000`. The backend `start` script runs `backend/server.js` through Nodemon and defaults to port `5000`. In production, `npm run build` in this folder installs frontend dependencies and runs the frontend build; the backend is configured to serve `frontend/build`.

### Optional development seed data

The server has unauthenticated seed endpoints. Seed users before products because product seeding requires an existing seller:

```text
GET /api/users/seed
GET /api/products/seed
```

These paths write to the configured database. They are for controlled development data only and should not be exposed publicly.

## Configuration

Create `e-comerce/.env` when overriding the defaults or enabling integrations. No sample credentials are included in the repository.

| Variable | Used by | Behavior in the code |
| --- | --- | --- |
| `PORT` | `backend/server.js` | HTTP/Socket.IO listener port; defaults to `5000`. |
| `MONGODB_URL` | `backend/server.js` | MongoDB connection string; defaults to `mongodb://localhost/amazona`. |
| `JWT_SECRET` | `backend/utils.js` | JWT signing and verification secret. The code falls back to a hard-coded development value, so set a strong secret outside local experiments. |
| `PAYPAL_CLIENT_ID` | `backend/server.js` | Returned by `GET /api/config/paypal`; defaults to `sb`. |
| `GOOGLE_API_KEY` | `backend/server.js` | Returned by `GET /api/config/google`; used by the map screen. |
| `MAILGUN_API_KEY` | `backend/utils.js` | Mailgun API key used after a payment update. |
| `MAILGUN_DOMIAN` | `backend/utils.js` | Mailgun domain. The misspelling is the exact property read by the current code. |

Keep `.env` uncommitted. The project `.gitignore` excludes it.

## Architecture

```mermaid
flowchart LR
  browser[React client\nReact Router + Redux] -->|/api requests via dev proxy| express[Express application]
  browser <-->|Socket.IO support events| sockets[Socket.IO server\nin same Node process]
  express --> products[Product router]
  express --> users[User router]
  express --> orders[Order router]
  express --> uploads[Upload router]
  products --> mongo[(MongoDB)]
  users --> mongo
  orders --> mongo
  express --> localfiles[/uploads on local disk/]
  browser -->|loads SDK after config response| paypal[PayPal JavaScript SDK]
  browser -->|loads map library with key| maps[Google Maps]
  orders -->|after payment update, when configured| mailgun[Mailgun]
  express -->|production static serving| build[frontend/build]
```

The Socket.IO users and messages are held in an array in the server process. They are not persisted to MongoDB and disappear when the process restarts.

## Application flows

### Product discovery to checkout

```mermaid
sequenceDiagram
  participant U as Shopper
  participant C as React + Redux client
  participant A as Express API
  participant M as MongoDB
  participant P as PayPal SDK

  U->>C: Search, browse, or open product
  C->>A: GET /api/products or /api/products/:id
  A->>M: Query Product documents
  M-->>A: Product data
  A-->>C: Product data / paginated result
  U->>C: Add item and provide checkout details
  C->>C: Persist cart, shipping address, payment method in localStorage
  C->>A: POST /api/orders (Bearer token)
  A->>M: Create Order
  M-->>A: Created order
  A-->>C: Order
  C->>A: GET /api/config/paypal
  A-->>C: PayPal client ID
  C->>P: Load PayPal JavaScript SDK
  P-->>C: Payment result
  C->>A: PUT /api/orders/:id/pay (Bearer token)
  A->>M: Mark order paid and store paymentResult
  A-->>C: Updated order
```

The API records the payment result sent by the client; the server does not contain a separate payment-provider verification or webhook handler.

### Support chat

```mermaid
sequenceDiagram
  participant Customer as Signed-in customer
  participant Client as Client ChatBox / SupportScreen
  participant Socket as Socket.IO server
  participant Admin as Signed-in admin

  Customer->>Socket: onLogin(user)
  Socket-->>Admin: updateUser(user), if an admin is online
  Customer->>Socket: onMessage(message)
  Socket-->>Admin: message(message), if an admin is online
  Admin->>Socket: onMessage(message)
  Socket-->>Customer: message(message), if the customer is online
```

If no admin is online, the server sends the customer a fixed “not online” response. Messages are not saved after restart.

## Capabilities and roles

| Area | Observed behavior |
| --- | --- |
| Identity | Registration and sign-in issue a 30-day JWT. Client sign-in state is stored in `localStorage`. |
| Catalogue | List endpoint supports name, category, seller, price, rating, sort, and page filters; page size is 3. Product reviews require authentication. |
| Cart and checkout | Cart quantities, shipping address, and payment method are managed client-side; an authenticated user can create an order. |
| Payments | The order screen dynamically loads the PayPal SDK. The payment-method UI also displays a Stripe option, but this repository has no Stripe server integration. |
| Sellers | Seller or admin tokens can create and update products and list orders. Seller screens are gated in the client. |
| Administration | Admin tokens gate user, product, order, dashboard, and support routes in the client and selected API operations. |
| Analytics | The order summary route aggregates counts, sales by day, and product counts by category. |
| Uploads | Authenticated multipart `image` uploads are written to `uploads/` with a timestamp and `.jpg` filename. |
| Maps | The signed-in map screen requests a Google Maps key from the server. |

See the [backend guide](backend/README.md) for exact endpoint access gates and [frontend guide](frontend/README.md) for declared browser routes.

## Folder guide

```text
e-comerce/
├── backend/       Express entry point, routers, Mongoose models, JWT/Mailgun utilities
├── frontend/      Create React App client: routes, components, Redux actions/reducers, screens
├── template/      Standalone HTML/CSS marketplace mock-up and images
├── uploads/       Server-side local image destination (served as /uploads)
├── package.json   Backend/server dependencies and scripts
└── Procfile       Process command for Node hosting environments
```

Each folder above has its own README where it is a runtime boundary or managed asset location.

## Operations and safeguards

- Run MongoDB before starting the server, or set `MONGODB_URL` to a reachable service.
- Do not run the seed routes against a shared or production database.
- Set `JWT_SECRET`; the source fallback is not suitable for deployed use.
- Treat upload storage as local and ephemeral unless a deployment mounts persistent storage. No cloud object store is configured here.
- Review authorization and ownership checks before deployment. For example, the current order-by-ID route checks only that a caller is authenticated; it does not compare the caller with the order owner in that handler.
- The backend serves the built client from `frontend/build`; run the documented build before using the server as a production web server.

## Scripts

| Directory | Script | Declared command |
| --- | --- | --- |
| `e-comerce/` | `npm start` | `nodemon --watch backend --exec node --experimental-modules backend/server.js` |
| `e-comerce/` | `npm run build` | Installs frontend dependencies, then runs the frontend build. |
| `e-comerce/frontend/` | `npm start` | `react-scripts start` |
| `e-comerce/frontend/` | `npm run build` | `react-scripts build` |
| `e-comerce/frontend/` | `npm test` | `react-scripts test` |

There is no committed backend test script or backend lockfile in this folder at the time of this documentation update.
