/**
 * Contact.js - Contact Section Component
 *
 * Provides a "Get In Touch" section with two parts:
 *
 * 1. Contact Information Cards (top):
 *    - Phone number with Phone icon
 *    - Physical address (Jaipur City, Rajasthan, India) with MapPin icon
 *    - Email address (cktourism@ck.in) with Mail icon
 *
 * 2. Contact Message Form (bottom):
 *    - Name input field (required)
 *    - Email input field (required)
 *    - Message textarea
 *    - "Send Message" submit button
 *
 * The section has a warm golden-brown background (#6d613c) and uses
 * semi-transparent input styling for a clean visual appearance.
 * Anchor ID "contactBody" allows the navbar "Contact" link to scroll here.
 */

import React, { Component } from "react";
import { Container, Row, Col, Button } from "reactstrap"; // Layout & UI components
import "../App.css";

// Import SVG icons for contact info display
import { ReactComponent as Phone } from "../assets/svg/phone.svg";
import { ReactComponent as MapPin } from "../assets/svg/map-pin.svg";
import { ReactComponent as Mail } from "../assets/svg/mail.svg";

/**
 * Contact - Renders contact info cards and a message form.
 * Anchor ID "contactBody" enables smooth-scroll navigation from the navbar.
 */
class Contact extends Component {
  render() {
    return (
      <div className="subComponent-lg" id="contactBody">
        <Container>
          {/* Section header */}
          <header className="headerTitle text-center">
            <h1> Contact </h1> <p> GET IN TOUCH WITH US </p>{" "}
          </header>{" "}

          {/* Contact information cards - 3-column layout */}
          <section className="svg-group text-center">
            <Row>
              {/* Phone number card */}
              <Col lg="4" md="4">
                <div className="svg-card-3">
                  <Phone width="50" height="55" strokeWidth="1" />
                  <p> 0912 345 6789 </p>{" "}
                </div>{" "}
              </Col>{" "}

              {/* Physical address card */}
              <Col lg="4" md="4">
                <div className="svg-card-3">
                  <MapPin width="55" height="55" strokeWidth="1" />
                  <p> Jaipur City, Rajasthan, India </p>{" "}
                </div>{" "}
              </Col>{" "}

              {/* Email address card */}
              <Col lg="4" md="4">
                <div className="svg-card-3">
                  <Mail width="55" height="55" strokeWidth="1" />
                  <p> cktourism@ck.in </p>{" "}
                </div>{" "}
              </Col>{" "}
            </Row>{" "}
          </section>{" "}

          <hr /> {/* Visual divider between info cards and form */}
          <br />

          {/* Message form section */}
          <section className="msg text-center">
            <form action="">
              <Row>
                {/* Left column - Name and Email input fields */}
                <Col sm="6">
                  <input
                    type="text"
                    name="Name"
                    id="reviewer-name"
                    placeholder="Your Name"
                    required
                  />
                  <br />
                  <input
                    type="email"
                    name="Email"
                    id="reviewer-email"
                    placeholder="Your email"
                    required
                  />
                </Col>{" "}

                {/* Right column - Message textarea and submit button */}
                <Col>
                  <textarea
                    name="Message"
                    id="reviewer-message"
                    rows="4"
                    placeholder="Your Message"
                  />
                  {/* Submit button - light outline style, left-aligned */}
                  <Button outline color="light" className="float-left">
                    Send Message{" "}
                  </Button>{" "}
                </Col>{" "}
              </Row>{" "}
            </form>{" "}
          </section>{" "}
        </Container>{" "}
      </div>
    );
  }
}

export default Contact;
