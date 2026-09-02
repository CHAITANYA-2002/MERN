# CK Tourism

CK Tourism is a client-side React site that presents a tourism landing page and one static tour-detail route. It uses local image assets, Reactstrap/Bootstrap components, and @reach/router. It does not include an API, database, account system, booking workflow, payment processing, or form-submission endpoint.

## Start

```bash
cd tourism-site-master
npm install
npm start
```

The Create React App development server normally opens on port 3000 when available. Use `npm run build` for a production build and `npm test` for the declared test command.

## Application structure

```mermaid
flowchart TD
  index[src/index.js] --> app[App]
  app --> navbar[NavbarMain — always rendered]
  app --> router[@reach/router]
  router --> home[Home at /]
  router --> tour[Tour at /tour]
  home --> hero[Hero]
  home --> about[About + MainCarousel]
  home --> packages[Package + TourCard]
  home --> services[Services]
  home --> contact[Contact]
  home --> footer[Footer]
```

## Routes

| Path | Component | What it contains |
| --- | --- | --- |
| `/` | `Home` | Hero, about/carousel, package filter, services, contact section, and footer. |
| `/tour` | `Tour` | A hard-coded Seaside Resort presentation, image gallery, and review/suggestion form markup. |

`NavbarMain` is rendered outside the router and therefore remains visible on both paths. Its navigation uses anchor links for sections on the home page.

## Interaction and data flow

```mermaid
sequenceDiagram
  participant Visitor
  participant Package as Package component
  participant State as React component state
  participant Cards as TourCard views

  Visitor->>Package: Click category badge
  Package->>State: Set selected category
  State-->>Package: Current category
  Package->>Cards: Render matching hard-coded tour objects
```

Tour package data is an in-file static array in [`src/components/Package.js`](src/components/Package.js). The carousel tracks its active slide in component state. The site has no application-data fetch or persistence layer; the separate service-worker helper fetches its worker file when production registration is attempted.

## Forms and their current scope

| Form | Location | Current behavior |
| --- | --- | --- |
| Contact form | `components/Contact.js` | Renders name, email, subject, and message controls with no submit handler or endpoint. |
| Tour feedback form | `pages/Tour.js` | Renders required name/email fields and a message control with no submit handler or endpoint. |

Submitting either form has no implemented server-side delivery or storage path in this repository.

## Folder guide

```text
tourism-site-master/
├── public/                    # CRA HTML template, manifest, robots rules, favicon
├── src/
│   ├── assets/svg/            # SVG icons imported as React components
│   ├── components/            # Landing-page sections and reusable tour card
│   ├── img/                   # Local backgrounds, carousel images, and tour-card images
│   ├── pages/                 # Home composition and static tour-detail page
│   ├── App.js                 # Persistent navbar and @reach/router configuration
│   ├── App.css                # Site-specific global styling
│   ├── index.js               # ReactDOM mount and Bootstrap CSS import
│   └── registerServiceWorker.js # Service-worker registration helper
├── LICENSE                    # Project licence file
└── package.json               # React 16 / Bootstrap 4 / Reactstrap dependencies and scripts
```

## Components

| Component | Responsibility |
| --- | --- |
| `NavbarMain` | Responsive collapse state and anchor navigation. |
| `Hero` | Landing banner and an anchor call-to-action to the About section. |
| `About` | Introductory content, value cards, and the carousel. |
| `MainCarousel` | Five local-image slides with next, previous, and indicator controls. |
| `Package` | Static tour catalogue and in-memory category selection. |
| `TourCard` | Image, title, description, and link-style button to `tour`. |
| `Services` | Static service cards with imported SVG icons. |
| `Contact` | Contact details and presentational form. |
| `Footer` | Static social icon links and copyright content. |
| `Tour` | Static detail layout, local gallery, and presentational feedback form. |

## Styling and assets

Bootstrap CSS is imported in `src/index.js`; Reactstrap provides components such as layout, navbar, cards, carousel, and buttons. [`src/App.css`](src/App.css) supplies the site-specific styles, while local images and SVG icons are bundled through source imports. No external data service is needed to render the tracked content.

## Service worker

`src/index.js` calls the `registerServiceWorker` helper. The helper attempts registration only in production builds and in browsers that support service workers. Development mode does not enable that registration path.

## Scripts

| Command | Result |
| --- | --- |
| `npm start` | Starts the Create React App development server. |
| `npm run build` | Produces a production build. |
| `npm test` | Runs the Create React App test runner. |
| `npm run eject` | Ejects Create React App configuration; this cannot be undone. |

## Licence

This project includes an [MIT Licence](LICENSE). It applies to this folder's project file; consult the repository root for the separate status of the other projects.
