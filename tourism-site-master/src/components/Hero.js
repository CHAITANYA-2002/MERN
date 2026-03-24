/**
 * Hero.js - Hero Banner Component
 *
 * A full-screen landing section that serves as the first visual impression.
 * Features:
 * - Full viewport height with a parallax background image (bg.png)
 * - Dark semi-transparent overlay for text readability
 * - Centered brand name "CK Tourism" with tagline
 * - "Explore More" call-to-action button that scrolls to the About section
 *
 * This is a stateless functional component since it has no interactive state.
 */

import React from "react";
import { Button } from "reactstrap"; // Reactstrap button with outline styling
import "../App.css";

/**
 * Hero - Full-screen landing banner with CTA.
 * The background image and overlay are styled via CSS (#hero, .wrapped-page).
 */
const Hero = () => (
  <div>
    {/* Main hero section - full viewport with parallax background */}
    <main className="cover-page" id="hero">
      {/* Dark overlay wrapper to ensure text is readable on the background */}
      <section className="wrapped-page">
        {/* Centered content block */}
        <div className="item-center">
          {/* Main brand heading */}
          <h1>CK Tourism</h1>

          {/* Tagline listing core offerings */}
          <h3>Tours | Travel | Guide</h3>

          {/* CTA button - scrolls down to the About section */}
          <Button outline color="warning" href="#about">
            Explore More
          </Button>
        </div>
      </section>
    </main>
  </div>
);

export default Hero;
