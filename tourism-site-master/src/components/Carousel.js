/**
 * Carousel.js - Image Carousel/Slider Component
 *
 * A responsive image carousel showcasing 5 popular tourist destinations.
 * Built with Reactstrap's Carousel components. Features:
 * - Auto-sliding image transitions with smooth animations
 * - Navigation controls (previous/next arrows)
 * - Slide indicators (dots) for direct slide selection
 * - Caption overlay with destination name and alt text
 *
 * Slide Data:
 *   1. Resorts (resort.jpg)
 *   2. Rock Climbing (gulp.jpg)
 *   3. Camping (camp.jpg)
 *   4. Beach (beach.jpg)
 *   5. Mountain Climbing (mountain.jpg)
 *
 * Uses class component to manage the active slide index and animation state.
 */

import React, { Component } from "react";

// Import destination images for carousel slides
import beach from "../img/beach.jpg";
import resort from "../img/resort.jpg";
import camp from "../img/camp.jpg";
import mountain from "../img/mountain.jpg";
import gulp from "../img/gulp.jpg";

// Import Reactstrap carousel components
import {
  Carousel,            // Main carousel wrapper
  CarouselItem,        // Individual slide container
  CarouselControl,     // Previous/Next navigation arrows
  CarouselIndicators,  // Bottom dot indicators
  CarouselCaption      // Text overlay on each slide
} from "reactstrap";

/**
 * Carousel slide data array.
 * Each item contains the image source, alt text, and caption heading.
 */
const items = [
  {
    src: resort,
    altText: "Slide 1",
    caption: "Resorts"
  },
  {
    src: gulp,
    altText: "Slide 2",
    caption: "Rock Climbing"
  },
  {
    src: camp,
    altText: "Slide 3",
    caption: "Camping"
  },
  {
    src: beach,
    altText: "Slide 4",
    caption: "Beach"
  },
  {
    src: mountain,
    altText: "Slide 5",
    caption: "Mountain Climbing"
  }
];

/**
 * MainCarousel - Image carousel with navigation controls.
 *
 * State:
 *   activeIndex (number) - The index of the currently displayed slide (0-based).
 *
 * Instance property:
 *   animating (boolean) - Prevents slide changes during transition animations
 *                         to avoid visual glitches.
 */
class MainCarousel extends Component {
  constructor(props) {
    super(props);
    this.state = { activeIndex: 0 }; // Start on the first slide

    // Bind navigation methods to maintain correct 'this' context
    this.next = this.next.bind(this);
    this.previous = this.previous.bind(this);
    this.goToIndex = this.goToIndex.bind(this);
    this.onExiting = this.onExiting.bind(this);
    this.onExited = this.onExited.bind(this);
  }

  /**
   * onExiting - Called when a slide begins its exit animation.
   * Sets the animating flag to prevent rapid slide changes.
   */
  onExiting() {
    this.animating = true;
  }

  /**
   * onExited - Called when a slide completes its exit animation.
   * Clears the animating flag to allow new slide transitions.
   */
  onExited() {
    this.animating = false;
  }

  /**
   * next - Advances to the next slide.
   * Wraps around to the first slide after the last one.
   * Blocked while an animation is in progress.
   */
  next() {
    if (this.animating) return;
    const nextIndex =
      this.state.activeIndex === items.length - 1
        ? 0 // Wrap to first slide
        : this.state.activeIndex + 1;
    this.setState({ activeIndex: nextIndex });
  }

  /**
   * previous - Goes back to the previous slide.
   * Wraps around to the last slide if on the first one.
   * Blocked while an animation is in progress.
   */
  previous() {
    if (this.animating) return;
    const nextIndex =
      this.state.activeIndex === 0
        ? items.length - 1 // Wrap to last slide
        : this.state.activeIndex - 1;
    this.setState({ activeIndex: nextIndex });
  }

  /**
   * goToIndex - Jumps directly to a specific slide by index.
   * Used by the carousel indicators (dots).
   * @param {number} newIndex - The slide index to navigate to.
   */
  goToIndex(newIndex) {
    if (this.animating) return;
    this.setState({ activeIndex: newIndex });
  }

  render() {
    const { activeIndex } = this.state;

    // Map each item in the data array to a CarouselItem component
    const slides = items.map(item => {
      return (
        <CarouselItem
          onExiting={this.onExiting}  // Lock animations during transition out
          onExited={this.onExited}    // Unlock after transition completes
          key={item.src}              // Unique key using image source
        >
          {/* Slide image - responsive with cover fit */}
          <img src={item.src} alt={item.altText} className="img-carousel" />

          {/* Caption overlay with heading and subtitle */}
          <CarouselCaption
            captionText={item.altText}    // Subtitle text
            captionHeader={item.caption}  // Main heading
          />
        </CarouselItem>
      );
    });

    return (
      <Carousel
        activeIndex={activeIndex}
        next={this.next}
        previous={this.previous}
      >
        {/* Slide indicator dots at the bottom */}
        <CarouselIndicators
          items={items}
          activeIndex={activeIndex}
          onClickHandler={this.goToIndex}
        />

        {/* Render all slide items */}
        {slides}

        {/* Previous arrow control */}
        <CarouselControl
          direction="prev"
          directionText="Previous"
          onClickHandler={this.previous}
        />

        {/* Next arrow control */}
        <CarouselControl
          direction="next"
          directionText="Next"
          onClickHandler={this.next}
        />
      </Carousel>
    );
  }
}

export default MainCarousel;
