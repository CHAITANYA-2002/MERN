/**
 * Navbar.js - Main Navigation Bar Component
 *
 * A fixed-top, responsive navigation bar built with Reactstrap's Navbar components.
 * Features:
 * - Dark semi-transparent background that overlays page content
 * - Brand name "CK Tourism" on the left
 * - Collapsible menu (hamburger toggler) for mobile screens
 * - Anchor links to page sections: About, Package, Services, Contact
 * - Login button on the right side
 *
 * Uses class component to manage the toggle state of the mobile menu.
 */

import React from "react";
import {
  Collapse,      // Collapsible wrapper for mobile nav menu
  Navbar,        // Main navbar container
  NavbarToggler, // Hamburger menu button for mobile
  NavbarBrand,   // Brand/logo link
  Nav,           // Navigation items container
  NavItem,       // Individual nav item wrapper
  NavLink,       // Navigation link element
  Container,     // Bootstrap responsive container
  Button,        // Login button
} from "reactstrap";
import "../App.css";

/**
 * NavbarMain - Fixed navigation bar with anchor links.
 *
 * State:
 *   isOpen (boolean) - Controls whether the mobile menu is expanded or collapsed.
 *
 * The navbar uses anchor links (href="#sectionId") to enable smooth scrolling
 * to the corresponding sections on the Home page.
 */
class NavbarMain extends React.Component {
  constructor(props) {
    super(props);

    // Bind the toggle method to maintain correct 'this' context
    this.toggle = this.toggle.bind(this);

    // Initialize state: mobile menu starts collapsed
    this.state = {
      isOpen: false,
    };
  }

  /**
   * toggle - Toggles the mobile navigation menu open/closed.
   * Inverts the current isOpen state value.
   */
  toggle() {
    this.setState({
      isOpen: !this.state.isOpen,
    });
  }

  render() {
    return (
      <div>
        {/* Fixed-top navbar with dark theme and semi-transparent background */}
        <Navbar
          color="faded"
          dark
          expand="md"        // Collapses into hamburger menu below 'md' breakpoint
          fixed={`top`}      // Stays fixed at top of viewport on scroll
          className="navDark" // Custom dark semi-transparent background
        >
          <Container>
            {/* Brand name / logo - links to homepage */}
            <NavbarBrand href="#"> CK Tourism </NavbarBrand>{" "}

            {/* Hamburger toggle button - only visible on mobile */}
            <NavbarToggler onClick={this.toggle} />{" "}

            {/* Collapsible navigation menu */}
            <Collapse isOpen={this.state.isOpen} navbar>
              <Nav className="ml-auto" navbar>
                {/* Anchor links to page sections (smooth scroll via #id) */}
                <NavItem>
                  <NavLink href="#about"> About </NavLink>{" "}
                </NavItem>{" "}
                <NavItem>
                  <NavLink href="#packageBody"> Package </NavLink>{" "}
                </NavItem>{" "}
                <NavItem>
                  <NavLink href="#servicesBody"> Services </NavLink>{" "}
                </NavItem>{" "}
                <NavItem>
                  <NavLink href="#contactBody"> Contact </NavLink>{" "}
                </NavItem>{" "}

                {/* Login button - green "success" color */}
                <Button color="success"> Login </Button>{" "}
              </Nav>{" "}
            </Collapse>{" "}
          </Container>{" "}
        </Navbar>{" "}
      </div>
    );
  }
}

export default NavbarMain;
