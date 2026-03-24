/**
 * Footer.js - Footer Section Component
 *
 * The bottom-most section of the Home page. Contains:
 * 1. Call-to-action text encouraging social media connection
 * 2. Social media icon links (Facebook, Twitter, LinkedIn, Instagram)
 * 3. Copyright notice
 *
 * The footer uses a dark brown background (#383322) with light-colored
 * icon links that brighten on hover for visual feedback.
 * Icons are imported as React SVG components from the assets/svg directory.
 */

import React, { Component } from "react";
import { Container, Row, Col, Button } from "reactstrap"; // Layout components
import "../App.css";

// Import social media SVG icons as React components
import { ReactComponent as Facebook } from "../assets/svg/facebook.svg";
import { ReactComponent as Twitter } from "../assets/svg/twitter.svg";
import { ReactComponent as Linkedin } from "../assets/svg/linkedin.svg";
import { ReactComponent as Instagram } from "../assets/svg/instagram.svg";

/**
 * Footer - Renders social media links and copyright information.
 * Uses a dark brown background with hover effects on social icons.
 */
class Footer extends Component {
  render() {
    return (
      <div className="subComponent-lg" id="footerBody">
        <Container>
          {/* Call-to-action header encouraging user engagement */}
          <header className="headerTitle text-center">
            <p>
              <b> CAN 'T WAIT TO GET INVOLVED</b>{" "}
            </p>{" "}
            <p>
              <b> CONNECT WITH US NOW </b>{" "}
            </p>{" "}
          </header>{" "}

          {/* Social media links section */}
          <footer className="svg-group text-center">
            <Row>
              {/* Facebook icon link */}
              <Col md="3" xs="6">
                <div className="svg-card-3">
                  <a href="#">
                    <Facebook width="50" height="55" strokeWidth="1" />
                  </a>{" "}
                </div>{" "}
              </Col>{" "}

              {/* Twitter icon link */}
              <Col md="3" xs="6">
                <div className="svg-card-3">
                  <a href="#">
                    <Twitter width="55" height="55" strokeWidth="1" />
                  </a>{" "}
                </div>{" "}
              </Col>{" "}

              {/* LinkedIn icon link */}
              <Col md="3" xs="6">
                <div className="svg-card-3">
                  <a href="#">
                    <Linkedin width="55" height="55" strokeWidth="1" />
                  </a>{" "}
                </div>{" "}
              </Col>{" "}

              {/* Instagram icon link */}
              <Col md="3" xs="6">
                <div className="svg-card-3">
                  <a href="#">
                    <Instagram width="55" height="55" strokeWidth="1" />
                  </a>{" "}
                </div>{" "}
              </Col>{" "}
            </Row>{" "}

            <hr /> {/* Visual divider */}
            <br />

            {/* Copyright notice */}
            <p> copyright 2019 | Ck Tourism </p>{" "}
          </footer>{" "}
        </Container>{" "}
      </div>
    );
  }
}

export default Footer;
