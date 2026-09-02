# OTT interface prototype

This folder is a React 17 visual prototype inspired by streaming-service interfaces. It is a front-end-only Create React App project. Despite the package name `netflix-mern`, the tracked code contains no Node/Express server, database, API client, authentication service, subscriptions, catalogue backend, or payment integration.

## Start

```bash
cd ott
npm install
npm start
```

The declared scripts are Create React App's `start`, `build`, `test`, and `eject` commands.

## Current rendered behavior

[`src/App.jsx`](src/App.jsx) imports `Home`, `Watch`, `Register`, and `Login`, but returns only `<Login />`. Therefore, a normal launch renders the sign-in form UI. Its fields and button have no state, submit handler, navigation, or authentication request.

```mermaid
flowchart TD
  index[src/index.js] --> app[src/App.jsx]
  app --> login[Login page — rendered]
  app -. imports but does not render .-> home[Home page]
  app -. imports but does not render .-> register[Register page]
  app -. imports but does not render .-> watch[Watch page]
```

## Source map

```text
ott/
├── public/                         # CRA HTML template, manifest, robots rules
├── src/
│   ├── components/
│   │   ├── featured/               # Hero-like featured media presentation
│   │   ├── list/                   # Horizontally translated media-row UI
│   │   ├── list-item/              # Hover media card and preview video UI
│   │   └── navbar/                 # Scroll-reactive navigation UI
│   ├── pages/
│   │   ├── home/                   # Navbar, featured block, four media rows
│   │   ├── login/                  # Static sign-in form markup
│   │   ├── register/               # Two-step local email/password form UI
│   │   └── watch/                  # Video player presentation
│   ├── App.jsx                     # Active root component
│   ├── app.scss                    # Global application styles
│   └── index.js                    # ReactDOM mount
└── package.json                    # Dependencies and CRA scripts
```

## Component behavior

| Component | Actual interaction |
| --- | --- |
| `Login` | Displays email/password inputs and a sign-in button; no event handlers. |
| `Register` | Stores entered email and password in component state to toggle between two form stages; does not submit or persist them. |
| `Home` | Composes the navbar, a featured block, and four repeated list rows. It is not rendered by `App`. |
| `Navbar` | Toggles its CSS class as `window.scrollY` changes; labels and icons are presentational. |
| `List` | Moves a hard-coded row of 15 `ListItem` components left/right through direct inline transforms. |
| `ListItem` | Shows static metadata and a remote trailer preview on hover; action icons have no click behavior. |
| `Featured` | Shows remote imagery, genre selector, and buttons with no connected data or actions. |
| `Watch` | Renders a remote video URL with native controls; its back label has no navigation handler. |

## UI data flow

```mermaid
flowchart LR
  state[Local React state] --> register[Register stage toggle]
  state --> list[List slide position]
  state --> hover[ListItem hover view]
  state --> nav[Navbar scroll class]
  remote[Remote image and video URLs] --> ui[Presentational UI]
  ui --> browser[Browser render]
```

The prototype fetches no application data. Its imagery and video previews are remote URLs embedded in JSX, so their availability is outside this repository's control.

## Technologies

| Purpose | Declared dependency |
| --- | --- |
| UI runtime | `react` and `react-dom` 17.0.2 |
| Icons | `@material-ui/icons` 4.11.2 |
| Component library | `@material-ui/core` 4.12.2 |
| Styling | `sass` 1.35.2 and co-located `.scss` files |
| Tooling | `react-scripts` 4.0.3 |

## What would be needed for a real service

Authentication, routing, catalogue/video APIs, persistent user data, authorization, media delivery rights, subscriptions, billing, and operational infrastructure are outside the current implementation. Treat this folder as a UI prototype until those components are deliberately added.
