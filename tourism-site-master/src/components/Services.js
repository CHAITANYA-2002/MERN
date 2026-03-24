/**
 * Services.js - Services Section Component
 *
 * Showcases the four core services offered by CK Tourism.
 * Displayed within a parallax background image overlay for visual impact.
 *
 * Services displayed:
 *   1. Promote Best Tours (Trending icon)
 *   2. Showcase Tourist Spot (Monitor icon)
 *   3. Best Travel Routes (Flag icon)
 *   4. Tour Guides (MapPin icon)
 *
 * Layout: 4-column responsive grid (collapses to 2 columns on smaller screens).
 * Each service card shows an SVG icon and description text with a hover border effect.
 *
 * The section uses a layered background:
 *   - Outer div (.wrapped-services): Parallax background image (bg2.jpg)
 *   - Inner div (#servicesBody): Dark semi-transparent overlay
 */

import React, { Component } from "react";
import { Container, Row, Col } from "reactstrap"; // Responsive grid layout
import "../App.css";

// Import SVG icons as React components for inline rendering
import { ReactComponent as Trending } from "../assets/svg/trending-up.svg";
import { ReactComponent as Flag } from "../assets/svg/flag.svg";
import { ReactComponent as Monitor } from "../assets/svg/monitor.svg";
import { ReactComponent as MapPin } from "../assets/svg/map-pin.svg";

/**
 * Services - Renders the services section with icon cards.
 * Anchor ID "servicesBody" allows the navbar "Services" link to scroll here.
 */
class Services extends Component {
  render() {
    return (
      /* Outer wrapper with parallax background image */
      <div className="wrapped-services">
        {/* Dark overlay for text readability on the background image */}
        <div className="subComponent" id="servicesBody">
          <Container>
            <section className="svg-group text-center">
              <Row>
                {/* Service 1 - Promote Best Tours */}
                <Col lg="3" md="6" sm="6">
                  <div className="svg-card-2">
                    <Trending width="50" height="55" strokeWidth="1" />
                    <p>Promote Best Tours</p>
                  </div>
                </Col>

                {/* Service 2 - Showcase Tourist Spot */}
                <Col lg="3" md="6" sm="6">
                  <div className="svg-card-2">
                    <Monitor width="55" height="55" strokeWidth="1" />
                    <p>Showcase Tourist Spot</p>
                  </div>
                </Col>

                {/* Service 3 - Best Travel Routes */}
                <Col lg="3" md="6" sm="6">
                  <div className="svg-card-2">
                    <Flag width="55" height="55" strokeWidth="1" />
                    <p>Best Travel Routes</p>
                  </div>
                </Col>

                {/* Service 4 - Tour Guides */}
                <Col lg="3" md="6" sm="6">
                  <div className="svg-card-2">
                    <MapPin width="55" height="55" strokeWidth="1" />
                    <p>Tour Guides</p>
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

export default Services;
