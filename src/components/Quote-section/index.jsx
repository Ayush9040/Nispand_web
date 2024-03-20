import "./styles.scss";
import ChevronRight from "../../assets/Icons/chevronRight.svg";
import ChevronLeft from "../../assets/Icons/chevronLeft.svg";
import ChevronRightMob from "../../assets/Icons/chevronRightMob.svg";
import ChevronLeftMob from "../../assets/Icons/chevronLeftMob.svg";
import React, { useState } from "react";

const QuoteSection = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const testimonials = [
    {
      content:
        "We’ve been using Nispand to kick start every new project and can’t imagine working without it.",
      author: "Bill Gates",
      founder: "Founder, Microsoft",
    },
    {
      content: "We’ve been using Nispand to kick start every new project ",
      author: "Gates",
      founder: "Founder, Micro",
    },
    {
      content:
        "Nispand to kick start every new project and can’t imagine working without it.",
      author: "Bill ",
      founder: "Founder, soft",
    },
  ];

  const handleChevronLeftClick = () => {
    setCurrentTestimonialIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const handleChevronRightClick = () => {
    setCurrentTestimonialIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="quote-sec">
      <img
        src={ChevronLeft}
        alt="Chevron Left"
        className="chevron-left"
        onClick={handleChevronLeftClick}
      />
      <div className="content-container">
        <div className="para">{testimonials[currentTestimonialIndex].content}</div>
        <div className="author">{testimonials[currentTestimonialIndex].author}</div>
        <div className="founder">{testimonials[currentTestimonialIndex].founder}</div>
      </div>
      <img
        src={ChevronRight}
        alt="Chevron Right"
        className="chevron-right"
        onClick={handleChevronRightClick}
      />
      {/* <img
        src={ChevronRight}
        alt="Chevron Right Mob"
        className="chevron-right"
        onClick={handleChevronRightClick}
      /> */}
    </div>
  );
};
export default QuoteSection;
