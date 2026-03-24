/**
 * Package.js - Tour Packages Section Component
 *
 * Displays a filterable grid of tour package cards. Features:
 * - Category filter badges (All, Beach, Mountain, Resort, Climbing, Camping, Honeymoon)
 * - Responsive card column layout (1 → 2 → 3 columns based on screen size)
 * - 10 pre-defined tour packages with images, titles, subtitles, and categories
 * - Each card links to the Tour detail page via the TourCard component
 *
 * State:
 *   cards (array) - The full list of tour objects loaded on mount
 *   category (string) - The currently selected filter category ("all" by default)
 *
 * Filtering logic: When "all" is selected, all cards are shown.
 * Otherwise, only cards whose category array includes the selected category are displayed.
 */

import React, { Component } from "react";
import { Container, Row, CardColumns, Badge } from "reactstrap"; // Layout & UI components
import TourCard from "./TourCard"; // Reusable tour card component
import "../App.css";

// Import tour package images
import imgCard1 from "../img/img-card (1).jpg";
import imgCard2 from "../img/img-card (2).jpg";
import imgCard3 from "../img/img-card (3).jpg";
import imgCard4 from "../img/img-card (4).jpg";
import imgCard5 from "../img/img-card (5).jpg";
import imgCard6 from "../img/img-card (6).jpg";
import imgCard7 from "../img/img-card (7).jpg";
import imgCard8 from "../img/img-card (8).jpg";
import imgCard9 from "../img/img-card (9).jpg";
import imgBarobaybay from "../img/barobaybay.jpg";

/**
 * Tour data array - Each tour has a unique ID, category tags, image, alt text,
 * display title, and location subtitle.
 * Categories are used for filtering and a single tour can belong to multiple categories.
 */
const tours = [
  {
    id: 1,
    category: ["resort", "honeymoon"],
    img: imgCard1,
    alt: "blah blah",
    title: "Seaside Resort",
    subtitle: "Batangas Resort"
  },
  {
    id: 2,
    category: ["beach", "mountain"],
    img: imgCard2,
    alt: "blah blah",
    title: "Isla de Gigantes",
    subtitle: "Carles, Iloilo"
  },
  {
    id: 3,
    category: ["resort", "honeymoon"],
    img: imgCard3,
    alt: "blah blah",
    title: "The Farm",
    subtitle: "San Benito, Batangas"
  },
  {
    id: 4,
    category: ["climbing", "mountain"],
    img: imgCard4,
    alt: "blah blah",
    title: "Poog",
    subtitle: "Cebu"
  },
  {
    id: 5,
    category: ["resort", "honeymoon", "beach"],
    img: imgCard5,
    alt: "blah blah",
    title: "Koro Sun Resort & Rainforest Spa",
    subtitle: "Vanua Levu, Fiji"
  },
  {
    id: 6,
    category: ["climbing", "mountain"],
    img: imgCard6,
    alt: "blah blah",
    title: "Pi Shan",
    subtitle: "Yangshuo China"
  },
  {
    id: 7,
    category: ["beach", "climbing"],
    img: imgCard7,
    alt: "blah blah",
    title: "El-Nido",
    subtitle: "Palawan"
  },
  {
    id: 8,
    category: ["honeymoon", "beach", "resort"],
    img: imgCard8,
    alt: "blah blah",
    title: "Shangri-La's Boracay Resort and Spa",
    subtitle: "Boracay Resort"
  },
  {
    id: 9,
    category: ["beach", "resort"],
    img: imgCard9,
    alt: "blah blah",
    title: "HUMANA Island Resort & Spa",
    subtitle: "Palawan"
  },
  {
    id: 10,
    category: ["camping", "beach"],
    img: imgBarobaybay,
    alt: "camping in the lake",
    title: "Barobaybay Camp Site",
    subtitle: "Barobaybay, Lavezares N. Samar"
  }
];

/**
 * Available filter categories.
 * "all" shows every tour; other values filter by matching category tag.
 */
const itemCategories = [
  "all",
  "beach",
  "mountain",
  "resort",
  "climbing",
  "camping",
  "honeymoon"
];

/**
 * Package - Tour packages section with category filtering.
 *
 * State:
 *   cards (array) - All tour objects (loaded from the tours constant on mount)
 *   category (string) - Currently active filter category
 */
class Package extends Component {
  state = {
    cards: [],        // Tour cards array, populated in componentDidMount
    category: "all"   // Default filter: show all tours
  };

  /**
   * componentDidMount - Lifecycle method called after initial render.
   * Loads the tours data into component state.
   */
  componentDidMount() {
    this.setState({ cards: tours });
  }

  render() {
    const { cards, category } = this.state;
    return (
      <div className="subComponent-lg" id="packageBody">
        <Container>
          {/* Section header */}
          <header className="headerTitle text-center">
            <h1>Tour Packages</h1>
            <p>A Great Collection of Our Tour Packages</p>
          </header>

          <section className="packageBody text-center">
            {/* Category filter badges - clicking sets the active filter */}
            {itemCategories.map((badge, index) => (
              <Badge
                key={index}
                href=""
                color={badge === category ? "dark" : "light"} // Highlight active badge
                onClick={() => this.setState({ category: badge })} // Update filter on click
              >
                {badge}
              </Badge>
            ))}

            {/* Tour card grid - responsive columns via CSS .card-columns */}
            <Row className="text-left">
              <CardColumns>
                {/*
                 * Filtering logic:
                 * - If category is "all": render every tour card
                 * - Otherwise: iterate each card's category array and render
                 *   only if a category matches the selected filter
                 */}
                {category !== "all"
                  ? cards.map(tourcard => {
                    return tourcard.category.map(catItem => {
                      return catItem === category ? (
                        <TourCard key={tourcard.id} tourcard={tourcard} />
                      ) : null;
                    });
                  })
                  : cards.map(tourcard => (
                    <TourCard key={tourcard.id} tourcard={tourcard} />
                  ))}
              </CardColumns>
            </Row>
          </section>
        </Container>
      </div>
    );
  }
}

export default Package;
