# MERN and React Projects

This repository is a collection of three independent JavaScript applications. It is **not** a monorepo with a shared install, build, or deployment command. Install and run each folder separately.

The documentation in this repository is intentionally code-backed: it describes files, dependencies, routes, and integrations present in the checkout. It does not describe planned services as if they already exist.

## Project catalogue

| Folder | What is implemented | Primary technologies | Documentation |
| --- | --- | --- | --- |
| [`e-comerce/`](e-comerce/README.md) | Full-stack marketplace-style application with an Express/MongoDB API, React client, Redux state, PayPal checkout wiring, image uploads, and in-memory Socket.IO support chat. | Node.js, Express, MongoDB/Mongoose, React 17, Redux, Socket.IO | [Application guide](e-comerce/README.md) · [API and backend](e-comerce/backend/README.md) · [Frontend](e-comerce/frontend/README.md) |
| [`ott/`](ott/readme.md) | React visual prototype for a streaming interface. The active application currently renders the sign-in screen; other UI components are present but not routed from the app root. | React 17, Material UI 4, Sass | [Project guide](ott/readme.md) |
| [`tourism-site-master/`](tourism-site-master/README.md) | Client-side tourism showcase with static package data, filtering, carousel interactions, and two browser routes. | React 16, Reactstrap, Bootstrap 4, @reach/router | [Project guide](tourism-site-master/README.md) |

## Repository map

```text
MERN/
├── README.md                         # This repository guide
├── docs/                             # Cross-project documentation and verification notes
├── e-comerce/                        # Full-stack marketplace application
│   ├── backend/                      # Express routers, Mongoose models, Socket.IO server
│   ├── frontend/                     # Create React App client
│   ├── template/                     # Standalone static HTML/CSS mock-up assets
│   └── uploads/                      # Local upload destination used by the backend
├── ott/                              # Streaming-interface React prototype
└── tourism-site-master/              # Static tourism React single-page app
```

## How the projects relate

```mermaid
flowchart TB
  repo[MERN repository]
  repo --> shop[e-comerce\nindependent full-stack app]
  repo --> ott[ott\nindependent React prototype]
  repo --> tourism[tourism-site-master\nindependent React SPA]

  shop --> api[Express + Socket.IO]
  shop --> client[React + Redux]
  api --> db[(MongoDB)]
  ott --> ottui[React + Sass UI]
  tourism --> tourui[React + Reactstrap UI]
```

There is no shared database, runtime, package manifest, environment file, or cross-project import between these folders.

## Quick start

Use a separate terminal for every running app. The commands below are the scripts declared in each project's `package.json`.

```bash
# Marketplace backend (requires MongoDB; see e-comerce documentation first)
cd e-comerce
npm install
npm start
```

```bash
# Marketplace frontend, in a second terminal
cd e-comerce/frontend
npm install
npm start
```

```bash
# OTT UI prototype
cd ott
npm install
npm start
```

```bash
# Tourism site
cd tourism-site-master
npm install
npm start
```

## Build compatibility

The projects use older `react-scripts`/Webpack releases. On Node.js `22.22.2`, the unmodified `npm run build` command in each project fails with `ERR_OSSL_EVP_UNSUPPORTED` before compilation. This is an OpenSSL 3 compatibility issue in the legacy toolchain, not a documentation failure.

For a temporary PowerShell-compatible build command, use:

```powershell
$env:NODE_OPTIONS = '--openssl-legacy-provider'
npm run build
```

With that environment setting, the production builds for all three projects compiled during this documentation update; the OTT and tourism builds reported existing source warnings. A durable fix would require deliberately updating the projects' build tooling rather than committing this environment variable or treating it as a dependency upgrade.

## Documentation index

| Document | Purpose |
| --- | --- |
| [`docs/README.md`](docs/README.md) | Repository-wide documentation map, boundaries, and maintenance rules. |
| [`e-comerce/README.md`](e-comerce/README.md) | Marketplace setup, architecture, data flows, roles, and operational notes. |
| [`e-comerce/backend/README.md`](e-comerce/backend/README.md) | API surface, data model, authentication gates, Socket.IO events, and environment variables. |
| [`e-comerce/frontend/README.md`](e-comerce/frontend/README.md) | Browser routes, Redux ownership, client persistence, and external browser integrations. |
| [`e-comerce/template/README.md`](e-comerce/template/README.md) | Scope of the standalone HTML/CSS template assets. |
| [`e-comerce/uploads/README.md`](e-comerce/uploads/README.md) | Local upload storage behavior and repository policy. |
| [`ott/readme.md`](ott/readme.md) | Actual OTT prototype behavior, component graph, and limitations. |
| [`tourism-site-master/README.md`](tourism-site-master/README.md) | Tourism site routes, components, local interactions, and limitations. |

## Important scope notes

- The e-commerce service includes routes that mutate data and a database seed path. Read its [backend guide](e-comerce/backend/README.md) before exposing it to a network.
- The OTT folder does not include an API, database, authentication service, catalogue service, or payment code. Its package name does not make it a MERN service.
- The tourism site has no API or persistence layer. Its contact and review forms are presentational HTML forms without submission handlers.
- A project licence file is present only in [`tourism-site-master/LICENSE`](tourism-site-master/LICENSE). Do not assume one repository-wide licence applies to the other folders.

## Contributing

1. Work within one project folder unless a change genuinely spans projects.
2. Keep implementation and its nearest README in sync.
3. Do not add credentials, `.env` files, generated builds, `node_modules`, or uploaded images to version control.
4. Run the relevant package script (`build` and, where applicable, `test`) before opening a change.
5. Describe observed behavior and known gaps precisely; label future work as future work.

## Documentation maintenance

Update the matching project README whenever you add a route, dependency, environment variable, data store, or external integration. The project guides link directly to the source folders they describe so readers can verify the documentation against implementation.
