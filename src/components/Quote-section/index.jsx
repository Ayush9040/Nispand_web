import "./styles.scss";
import ChevronRight from "../../assets/Icons/chevronRight.svg";
import ChevronLeft from "../../assets/Icons/chevronLeft.svg";
import ChevronRightMob from "../../assets/Icons/chevronRightMob.svg";
import ChevronLeftMob from "../../assets/Icons/chevronLeftMob.svg";
import React, { useState } from "react";
import mal from "../../assets/Images/mal.jpeg"
import chiru from "../../assets/Images/chiru.jpg"

const QuoteSection = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const testimonials = [
    {
      content:
        "I recently discovered the Nispand app, and it has become an essential part of my daily routine. I’ve been diligently following the 10-minute guided meditations, and they have profoundly transformed my mindset and breathing. Each session leaves me feeling calm and stress-free. In just 10 minutes, my worries disappear, and I find a sense of tranquillity.",
      author: "Malgorzata Laczna",
      img:mal
    },
    {
      content: "The Nispand app has become my go-to wellness companion. It offers everything from guided meditations to asana and pranayama sessions, diet consultations, a mood checker, and journaling. This app has truly transformed my life for the better. I am now more organized, productive, calm, and patient, positively impacting both my personal and professional life. ",
      author: "Chiranshi Baxi",
      img:chiru
      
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
      <div className="text-content">
        <div className="para">{testimonials[currentTestimonialIndex].content}</div>
      </div>
      <div className="author-container">
        <img
          src={testimonials[currentTestimonialIndex].img}
          alt={`${testimonials[currentTestimonialIndex].author}'s picture`}
          className="testimonial-img"
        />
        <div className="author">{testimonials[currentTestimonialIndex].author}</div>
      </div>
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
