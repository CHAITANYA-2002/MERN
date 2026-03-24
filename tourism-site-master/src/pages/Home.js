/**
 * Home.js - Home Page Component
 *
 * The main landing page that composes all the major sections into a single
 * scrollable page. This is the default route ("/") in the application.
 *
 * Sections rendered (top to bottom):
 *   1. Hero     - Full-screen parallax banner with CTA
 *   2. About    - Image carousel + value proposition cards
 *   3. Package  - Filterable tour packages card grid
 *   4. Services - Service offerings with parallax background
 *   5. Contact  - Contact info + message form
 *   6. Footer   - Social media links + copyright
 *
 * The page container (#home) has smooth scrolling enabled via CSS.
 * The fixed Navbar (rendered in App.js) uses anchor links (#about, #packageBody, etc.)
 * to navigate to the corresponding sections on this page.
 */

import React, { Component } from "react";
import "../App.css"; // Global application styles

// Import all section components that compose the Home page
import Hero from "../components/Hero";
import About from "../components/About";
import Package from "../components/Package";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

/**
 * Home - Main landing page component.
 * Renders all sections in order within a scrollable container.
 * The #home ID enables full-height smooth scrolling via CSS.
 */
class Home extends Component {
  render() {
    return (
      <div id='home'>
        <Hero />      {/* Full-screen hero banner */}
        <About />     {/* Carousel + About info cards */}
        <Package />   {/* Filterable tour packages */}
        <Services />  {/* Service offerings */}
        <Contact />   {/* Contact form + info */}
        <Footer />    {/* Social links + copyright */}
      </div>
    );
  }
}

export default Home;
