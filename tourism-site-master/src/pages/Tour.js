/**
 * Tour.js - Tour Detail Page Component
 *
 * An individual tour detail page accessible at the "/tour" route.
 * Currently displays a hardcoded example tour (Seaside Resort, Batangas).
 *
 * Page sections:
 *   1. Tour Cover - Large hero image with tour name and location
 *   2. Tour Info - Two-column layout:
 *      - Left (8 cols): Detailed tour description (Lorem ipsum placeholder)
 *      - Right (4 cols): Image gallery thumbnails (4 clickable images)
 *   3. Reviews & Suggestions - User feedback form with:
 *      - Name input (required)
 *      - Email input (required)
 *      - Message textarea
 *      - Submit button
 *
 * Note: This is a stateless functional component using placeholder content.
 * In a full implementation, tour data would be fetched dynamically based on
 * a route parameter (e.g., /tour/:id).
 */

import React from "react";
import { Container, Row, Col, Button } from "reactstrap"; // Layout & UI components
import "../App.css";

// Import tour images for the detail page and gallery
import imgCard1 from "../img/img-card (1).jpg";
import imgCard2 from "../img/img-card (2).jpg";
import imgCard3 from "../img/img-card (3).jpg";
import imgCard4 from "../img/img-card (4).jpg";

/**
 * Tour - Individual tour detail page.
 * Displays tour cover image, description, image gallery, and review form.
 */
const Tour = () => (
  <div className="subComponent">
    <Container>
      {/* Tour cover section - large image with name and location */}
      <section className="tour-cover item-center">
        <img src={imgCard1} alt="" />
        <h1>Seaside Resort</h1>
        <h4>Batangas Resort</h4>
      </section>

      {/* Tour information section - description + gallery */}
      <section className="tour-info">
        <Row>
          {/* Left column (8/12) - Tour description text */}
          <Col sm="8">
            <div className="tour-desc">
              {/* Placeholder description paragraphs */}
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. In
                imperdiet, sem id vehicula lacinia, mi purus lacinia mauris,
                vitae mollis nisl elit in lorem. Suspendisse potenti. Cras
                elementum ullamcorper tortor, rutrum convallis nunc tempor
                tristique. Donec ut ipsum vel mauris hendrerit efficitur. Nullam
                eget massa interdum, euismod nunc ac, maximus risus. Aliquam nec
                rhoncus tortor. Suspendisse nulla diam, hendrerit a metus vitae,
                rutrum hendrerit nisl. Nulla vel venenatis massa. Mauris lacinia
                porttitor ex, a egestas nisi fringilla vitae. Nam fringilla leo
                ante, id interdum sapien facilisis vel. Morbi ut suscipit nulla.
                Sed vitae tempus elit, at laoreet urna.
              </p>
              <p>
                Morbi facilisis, odio vitae egestas pretium, mauris tortor
                vulputate dolor, non interdum nunc tellus at dolor. Donec
                condimentum et augue vitae volutpat. Fusce vitae laoreet sem.
                Integer a justo sit amet nibh vehicula blandit. Suspendisse
                faucibus venenatis egestas. In vulputate sapien sit amet ligula
                vulputate, in consequat ex molestie. Curabitur hendrerit
                pulvinar vehicula. Phasellus quis posuere tortor. Cras
                pellentesque vehicula dui nec fermentum. Sed venenatis nunc
                justo. Quisque metus est, volutpat quis scelerisque in,
                fermentum sed lacus. Sed sed pretium massa. Aenean imperdiet
                molestie turpis at egestas.
              </p>
            </div>
          </Col>

          {/* Right column (4/12) - Tour image gallery */}
          <Col sm="4">
            <div className="tour-gallery">
              {/* Clickable thumbnail images - each links to the full image */}
              <a href={imgCard1}>
                <img src={imgCard1} alt="" />
              </a>
              <a href={imgCard2}>
                <img src={imgCard2} alt="" />
              </a>
              <a href={imgCard3}>
                <img src={imgCard3} alt="" />
              </a>
              <a href={imgCard4}>
                <img src={imgCard4} alt="" />
              </a>
            </div>
          </Col>
        </Row>
      </section>
    </Container>

    {/* Reviews and Suggestions section */}
    <section className="reviews">
      <Container>
        <section className="tour-msg text-center">
          <h1>Reviews and Suggestions</h1>
          <p>We're glad to hear something from you.</p>

          {/* Review submission form */}
          <form action="">
            <Row>
              {/* Left column - Name and Email inputs */}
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
              </Col>

              {/* Right column - Message textarea */}
              <Col>
                <textarea
                  name="Message"
                  id="reviewer-message"
                  rows="4"
                  placeholder="Your Message"
                />
              </Col>
            </Row>

            {/* Submit button - outlined secondary style, right-aligned */}
            <Button outline color="secondary" className="float-right">
              Submit
            </Button>
          </form>
        </section>
      </Container>
    </section>
  </div>
);

export default Tour;
