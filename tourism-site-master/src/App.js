/**
 * App.js - Root Application Component
 *
 * The top-level component that provides the overall layout structure:
 * - NavbarMain: Fixed navigation bar displayed on every page
 * - Router: @reach/router handles client-side routing between pages
 *
 * Routes:
 *   "/" -> Home page (main landing page with all sections)
 *   "/tour" -> Tour detail page (individual tour info + reviews)
 */

import React, { Component } from "react";
import "./App.css"; // Global application styles
import { Router, Link } from "@reach/router"; // Client-side routing library
import NavbarMain from "./components/Navbar"; // Navigation bar component
import Home from "./pages/Home"; // Home page (landing page with all sections)
import Tour from "./pages/Tour"; // Tour detail page

/**
 * App - Root class component
 * Renders the persistent navbar and the route-based page content below it.
 */
class App extends Component {
  render() {
    return (
      <div className="App">
        {/* Persistent navigation bar - visible on all pages */}
        <NavbarMain />

        {/* Client-side router - renders the matching page component */}
        <Router>
          <Home path="/" />    {/* Home page at the root URL */}
          <Tour path="tour" /> {/* Tour detail page at /tour */}
        </Router>
      </div>
    );
  }
}

export default App;
