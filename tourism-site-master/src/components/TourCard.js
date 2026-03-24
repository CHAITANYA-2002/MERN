/**
 * TourCard.js - Reusable Tour Card Component
 *
 * A presentational (stateless) component that renders a single tour package card.
 * Each card displays:
 * - Tour image (full-width cover)
 * - Tour title and location subtitle
 * - "Read more" button linking to the Tour detail page (/tour)
 *
 * Props:
 *   tourcard (object) - Tour data object containing:
 *     - img (string): Image source path
 *     - alt (string): Image alt text for accessibility
 *     - title (string): Tour name/heading
 *     - subtitle (string): Location or secondary description
 *
 * Used by the Package component to render each tour in the filterable grid.
 */

import React from "react";
import {
  Card,          // Card container with shadow/border
  CardImg,       // Card image element (positioned at top)
  CardBody,      // Card content area below the image
  CardTitle,     // Card heading text
  CardSubtitle,  // Card secondary text
  Button         // Action button
} from "reactstrap";
import "../App.css";

/**
 * TourCard - Renders a single tour card.
 * Destructures the tourcard prop to extract image, alt text, title, and subtitle.
 */
const TourCard = ({ tourcard }) => {
  const { img, alt, title, subtitle } = tourcard;
  return (
    <Card>
      {/* Tour destination image - displayed at the top of the card */}
      <CardImg top width="100%" src={img} alt={alt} />

      <CardBody>
        {/* "Read more" button - navigates to the tour detail page */}
        <Button outline color="secondary" className="float-right" href="tour">
          Read more
        </Button>

        {/* Tour name */}
        <CardTitle>{title}</CardTitle>

        {/* Tour location / subtitle */}
        <CardSubtitle>{subtitle}</CardSubtitle>
      </CardBody>
    </Card>
  );
};

export default TourCard;
