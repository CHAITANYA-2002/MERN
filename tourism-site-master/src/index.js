/**
 * index.js - Application Entry Point
 *
 * This is the main entry file for the React application. It:
 * 1. Imports the root App component
 * 2. Loads Bootstrap CSS globally for responsive grid and UI components
 * 3. Loads custom global styles from index.css
 * 4. Renders the App component into the DOM
 * 5. Registers a service worker for offline caching in production
 */

import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import registerServiceWorker from "./registerServiceWorker";

// Import Bootstrap 4 CSS framework for responsive grid, buttons, cards, etc.
import "bootstrap/dist/css/bootstrap.css";

// Import custom global styles (body margin, padding, font-family)
import "./index.css";

// Mount the root App component into the #root div in public/index.html
ReactDOM.render(<App />, document.getElementById("root"));

// Register the service worker to enable offline caching in production builds
registerServiceWorker();
