# 🌍 CK Tourism - Travel & Tour Booking Website

A modern, responsive tourism website built with **React** and **Reactstrap** that showcases tourist destinations, tour packages, and travel services. Users can browse trending tours, filter by category, view detailed tour information, and get in touch via a contact form.

---

## 📸 Features

- **Hero Landing Section** — Full-screen hero banner with a parallax background and call-to-action button.
- **Image Carousel** — Auto-sliding carousel showcasing popular destinations (Resorts, Beaches, Camping, Mountains, Rock Climbing).
- **About Section** — Highlights the site's key values: Best Price Guarantee, Trust & Safety, Best Travel Agent, and Travel Insurance.
- **Tour Packages** — Filterable tour card gallery with categories: Beach, Mountain, Resort, Climbing, Camping, and Honeymoon.
- **Tour Detail Page** — Dedicated page for individual tours with descriptions, image gallery, and a review/suggestion form.
- **Services Section** — Showcases four core services with SVG icons on a parallax background overlay.
- **Contact Section** — Contact info (Phone, Location, Email) and a message form for user inquiries.
- **Footer** — Social media links (Facebook, Twitter, LinkedIn, Instagram) and copyright info.
- **Responsive Navigation** — Collapsible navbar with smooth anchor-scroll navigation and a login button.
- **Service Worker** — Built-in PWA support for offline caching in production builds.

---

## 🛠️ Tech Stack

| Layer        | Technology                                                   |
| ------------ | ------------------------------------------------------------ |
| **Frontend** | [React 16](https://reactjs.org/) (Class Components)         |
| **UI/CSS**   | [Bootstrap 4](https://getbootstrap.com/) + [Reactstrap 6](https://reactstrap.github.io/) |
| **Routing**  | [@reach/router](https://reach.tech/router/)                  |
| **Icons**    | Feather Icons (SVG imports as React components)              |
| **Tooling**  | [Create React App](https://create-react-app.dev/) (react-scripts 2.0.4) |

---

## 📁 Project Structure

```
tourism-site-master/
├── public/
│   ├── index.html              # Main HTML template (app entry point)
│   ├── favicon.ico             # Site favicon
│   └── manifest.json           # PWA manifest metadata
├── src/
│   ├── index.js                # React DOM entry point, Bootstrap CSS import
│   ├── index.css               # Global body styles (margin, padding, font)
│   ├── App.js                  # Root component with Router setup (Home, Tour)
│   ├── App.css                 # Global stylesheet (hero, carousel, cards, etc.)
│   ├── App.test.js             # Default test file
│   ├── registerServiceWorker.js # PWA service worker registration/utilities
│   ├── logo.svg                # Default React logo
│   ├── assets/
│   │   └── svg/                # Feather SVG icons (award, compass, phone, etc.)
│   ├── components/
│   │   ├── Navbar.js           # Top navigation bar with anchor links & login button
│   │   ├── Hero.js             # Full-screen hero banner with CTA
│   │   ├── Carousel.js         # Image carousel (5 destination slides)
│   │   ├── About.js            # About section with carousel + value cards
│   │   ├── Package.js          # Tour packages with category filter & card grid
│   │   ├── TourCard.js         # Reusable tour card (image, title, "Read more")
│   │   ├── Services.js         # Services section with SVG icon cards
│   │   ├── Contact.js          # Contact info + message form
│   │   └── Footer.js           # Social links footer + copyright
│   ├── img/                    # Tour & background images (23 files)
│   └── pages/
│       ├── Home.js             # Home page composing all sections
│       └── Tour.js             # Individual tour detail page with reviews form
└── package.json                # Project dependencies and scripts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v10 or higher recommended)
- **npm** (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/tourism-site-master.git

# 2. Navigate to the project folder
cd tourism-site-master

# 3. Install dependencies
npm install
```

### Running the App

```bash
# Start the development server (opens http://localhost:3000)
npm start
```

### Building for Production

```bash
# Create an optimized production build in the /build folder
npm run build
```

### Running Tests

```bash
# Run the test suite
npm test
```

---

## 📝 Available Scripts

| Script          | Description                                        |
| --------------- | -------------------------------------------------- |
| `npm start`     | Runs the app in development mode on `localhost:3000`|
| `npm run build` | Builds the app for production to the `build/` folder|
| `npm test`      | Launches the test runner in interactive watch mode  |
| `npm run eject` | Ejects from Create React App (one-way operation)   |

---

## 🗺️ Routes

| Path    | Page      | Description                                       |
| ------- | --------- | ------------------------------------------------- |
| `/`     | Home      | Main landing page with all sections               |
| `/tour` | Tour      | Individual tour detail with gallery & review form |

---

## 🏗️ Component Architecture

```
App
├── NavbarMain          (Fixed top navbar with anchor links)
└── Router
    ├── Home (path="/")
    │   ├── Hero         (Full-screen landing banner)
    │   ├── About        (Carousel + value proposition cards)
    │   │   └── MainCarousel  (5-slide image carousel)
    │   ├── Package      (Filterable tour cards grid)
    │   │   └── TourCard (Reusable card for each tour)
    │   ├── Services     (Service offerings with icons)
    │   ├── Contact      (Contact info + message form)
    │   └── Footer       (Social links + copyright)
    └── Tour (path="/tour")
        (Tour detail, gallery, review form)
```

---

## 🎨 Styling Overview

- **Bootstrap 4** provides the responsive grid and base component styles.
- **Custom CSS** (`App.css`) adds:
  - Parallax hero & services backgrounds (`background-attachment: fixed`)
  - Dark semi-transparent navbar overlay
  - Responsive card column layouts via media queries (1 → 2 → 3 columns)
  - SVG icon cards with hover effects (circular border-radius on hover)
  - Global 0.3s transitions for smooth UI interactions
  - Gold accent color (`#fdd86a`) for active/hover nav links

---

## 👥 User Roles (Planned)

| Role              | Access                                              |
| ----------------- | --------------------------------------------------- |
| **Admin**         | Full CRUD access — add, update, remove tours        |
| **Registered User** | Request tours, like/rate/comment, share on social media |
| **Guest User**    | View-only access to tour listings                   |

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- [React](https://reactjs.org/) — JavaScript library for building user interfaces
- [Reactstrap](https://reactstrap.github.io/) — Bootstrap 4 components for React
- [Bootstrap](https://getbootstrap.com/) — CSS framework for responsive design
- [@reach/router](https://reach.tech/router/) — Accessible routing for React
- [Feather Icons](https://feathericons.com/) — Beautiful open-source SVG icons
- [Create React App](https://create-react-app.dev/) — Zero-config React tooling
