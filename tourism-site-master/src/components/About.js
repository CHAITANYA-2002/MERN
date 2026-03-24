/**
 * About.js - About Section Component
 *
 * Displays the "About Travel" section on the Home page. Contains:
 * 1. MainCarousel - Image carousel showing popular destinations (rendered above)
 * 2. About body - Title, subtitle, and four SVG icon cards highlighting key values:
 *    - Best Price Guarantee (Award icon)
 *    - Trust and Safety (Shield icon)
 *    - Best Travel Agent (Heart icon)
 *    - Travel Insurance (Compass icon)
 *
 * The entire section is wrapped in an anchor target (#about) for navbar navigation.
 * Uses a responsive 4-column grid layout (collapses to 2 columns on smaller screens).
 */

import React, { Component } from "react";
import { Container, Row, Col } from "reactstrap"; // Bootstrap responsive grid
import "../App.css";
import MainCarousel from "./Carousel"; // Image carousel sub-component

// Import SVG icons as React components for inline rendering
import { ReactComponent as Award } from "../assets/svg/award.svg";
import { ReactComponent as Shield } from "../assets/svg/shield.svg";
import { ReactComponent as Compass } from "../assets/svg/compass.svg";
import { ReactComponent as Heart } from "../assets/svg/heart.svg";

/**
 * About - Renders the About section with carousel and value proposition cards.
 * Anchor ID "about" allows the navbar "About" link to scroll here.
 */
class About extends Component {
  render() {
    return (
      <div id='about'>
        {/* Image carousel showcasing popular destinations */}
        <MainCarousel />

        {/* About body section with light gray background */}
        <div className="subComponent" id="aboutBody">
          <Container>
            {/* Section header - title and subtitle */}
            <header className="headerTitle text-center">
              <h1>About Travel</h1>
              <p>Tour Guide & Private Guided Tours</p>
            </header>

            {/* Four value proposition cards in a responsive grid */}
            <section className="svg-group text-center subComponent">
              <Row>
                {/* Card 1 - Best Price Guarantee */}
                <Col lg="3" md="6" sm="6">
                  <div className="svg-card">
                    <Award width="48" height="48" strokeWidth="1" />
                    <p>Best Price Guarantee</p>
                  </div>
                </Col>

                {/* Card 2 - Trust and Safety */}
                <Col lg="3" md="6" sm="6">
                  <div className="svg-card">
                    <Shield width="48" height="48" strokeWidth="1" />
                    <p>Trust and Safety</p>
                  </div>
                </Col>

                {/* Card 3 - Best Travel Agent */}
                <Col lg="3" md="6" sm="6">
                  <div className="svg-card">
                    <Heart width="48" height="48" strokeWidth="1" />
                    <p>Best Travel Agent</p>
                  </div>
                </Col>

                {/* Card 4 - Travel Insurance */}
                <Col lg="3" md="6" sm="6">
                  <div className="svg-card">
                    <Compass width="48" height="48" strokeWidth="1" />
                    <p>Travel Insurance</p>
                  </div>
                </Col>
              </Row>
            </section>
          </Container>
        </div>
      </div>
    );
  }
}

export default About;
