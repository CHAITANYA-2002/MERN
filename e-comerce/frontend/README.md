# E-commerce frontend

This is a Create React App client for the marketplace application. It uses React 17, React Router 6, Redux with Redux Thunk, and Axios. During development, its package configuration proxies browser API calls to `http://127.0.0.1:5000`.

## Start the client

```bash
cd e-comerce/frontend
npm install
npm start
```

The client needs the e-commerce backend running for catalogue, authentication, order, upload, configuration, map, and support-chat features. Refer to the parent [application guide](../README.md) for backend configuration.

## Client architecture

```mermaid
flowchart LR
  screens[Route screens] --> actions[Redux thunk actions]
  actions --> reducers[Redux reducers]
  reducers --> store[Redux store]
  actions -->|Axios /api/*| api[Express backend]
  screens -->|read/write| local[localStorage]
  support[ChatBox / SupportScreen] <-->|Socket.IO| socket[Backend Socket.IO]
  order[OrderScreen] --> paypal[PayPal JavaScript SDK]
  map[MapScreen] --> maps[Google Maps library]
```

The store combines cart, user, product, and order reducer groups in [`src/store.js`](src/store.js). Cart items, shipping address, payment method, and sign-in information are initialized from `localStorage` when the store is created.

## Declared browser routes

The routes below are declared in [`src/App.js`](src/App.js). A declaration is not a guarantee that every screen has complete production behavior.

| Route | Screen | Gate in client |
| --- | --- | --- |
| `/` | Home | Public |
| `/seller/:id` | Seller | Public |
| `/cart`, `/cart/:id` | Cart | Public |
| `/product/:id` | Product detail | Public |
| `/product/:id/edit` | Product edit | Declared directly in `App.js` |
| `/signin`, `/register` | Sign in / registration | Public |
| `/shipping`, `/payment`, `/placeorder` | Checkout steps | Public routes; screens redirect as their own state requires |
| `/order/:id`, `/orderhistory` | Order detail / history | Public routes; API requests require a token |
| `/search/...` | Search | Public; routes cover name, category, and filter parameter variants |
| `/profile`, `/map` | Profile / map | `PrivateRoute` |
| `/productlist`, `/productlist/pageNumber/:pageNumber`, `/orderlist`, `/userlist`, `/user/:id/edit`, `/dashboard`, `/support` | Administrative screens | `AdminRoute` |
| `/productlist/seller`, `/orderlist/seller` | Seller management screens | `SellerRoute` |

## State and data flow

```mermaid
sequenceDiagram
  participant Screen as React screen
  participant Action as Thunk action
  participant API as Express API
  participant Reducer as Redux reducer
  participant Storage as localStorage

  Screen->>Action: dispatch intent
  Action->>Reducer: request action
  Action->>API: Axios request
  API-->>Action: data or error
  Action->>Reducer: success/fail action
  Reducer-->>Screen: selector-driven render
  Action->>Storage: persist cart or user data where implemented
```

### Persisted browser keys

| Key | Written by |
| --- | --- |
| `cartItems` | Cart actions |
| `shippingAddress` | Cart actions |
| `paymentMethod` | Cart actions |
| `userInfo` | Sign-in, registration, and profile-update actions |

These values are browser-local. The order is persisted only after the client submits it to the API.

## Source directory guide

```text
src/
├── actions/       Async Axios and local-storage workflows
├── components/    Reusable UI and route guard components
├── constants/     Redux action-type constants
├── reducers/      Redux state transitions
├── screens/       Route-level views
├── App.js         Router and shared application shell
├── index.js       React entry point
├── store.js       Store setup and persisted initial state
└── utils.js       Client helper functions
```

### Key component responsibilities

| Area | Files |
| --- | --- |
| Route guards | `components/PrivateRoute.js`, `AdminRoute.js`, `SellerRoute.js` |
| Shared commerce UI | `Product.js`, `Rating.js`, `SearchBox.js`, `CheckoutSteps.js`, loading/message boxes |
| Customer support UI | `ChatBox.js`, `screens/SupportScreen.js` |
| Catalogue and reviews | `HomeScreen.js`, `ProductScreen.js`, `SearchScreen.js`, `SellerScreen.js` |
| Checkout and orders | Cart, shipping, payment, place-order, order, and order-history screens |
| Management | Product, order, user, dashboard, profile, and seller screens |

## External browser integrations

| Integration | Current implementation |
| --- | --- |
| PayPal | `OrderScreen` fetches `/api/config/paypal`, injects a `paypal.com/sdk/js` script, then uses `react-paypal-button-v2`. |
| Google Maps | `MapScreen` fetches `/api/config/google` and uses `@react-google-maps/api`. |
| Socket.IO | Customer `ChatBox` and admin `SupportScreen` connect through `socket.io-client`. Server chat state is in-memory only. |
| Product images | Static images live under `public/images`; seller/admin upload flow posts multipart data to `/api/uploads`. |

## Scripts

| Command | Result |
| --- | --- |
| `npm start` | Starts the Create React App development server. |
| `npm run build` | Produces a production build. |
| `npm test` | Starts the Create React App test runner. |
| `npm run eject` | Ejects Create React App configuration; this is irreversible. |

## Client-side limits to understand

- Route guards improve the browser experience but do not replace server authorization; the backend remains the security boundary.
- PayPal checkout is wired in the client, while the backend marks orders paid from the client-provided payment result.
- The UI shows a Stripe payment-method option, but no Stripe API integration exists in the tracked server code.
- The frontend only uses the configured development proxy; it has no separate `REACT_APP_API_URL` setting in its package or source.
