import React, { useState, useEffect } from "react";
import ChevronRight from "../../assets/Icons/chevronRight.svg";
import ChevronLeft from "../../assets/Icons/chevronLeft.svg";
import ChevronRightMob from "../../assets/Icons/chevronRightMob.svg";
import ChevronLeftMob from "../../assets/Icons/chevronLeftMob.svg";
import noa from "../../assets/Images/Noa.jpeg";
import chiru from "../../assets/Images/chiru.jpg";
import kavita from "../../assets/Images/kavita.jpg";
import kelly from "../../assets/Images/Kelly.jpg";
import rohit from "../../assets/Images/Rohit.jpg";
import newnew from "../../assets/Images/newnew.jpeg";
import "./styles.scss";

const QuoteSection = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const testimonials = [
    // {
    //   content:
    //     "Nispand has transformed my fitness journey. The asana and pranayama session, goal tracking and diet consultations have improved my physical & mental health and sleep patterns. With structured routines and health tracking, I feel more energized and healthier daily.",
    //   author: "Rohit Patil",
    //   img: rohit,
    // },
    // {
    //   content:
    //     "The Nispand app has become my go-to wellness companion. It offers everything from guided meditations to asana and pranayama sessions, diet consultations, a mood checker, and journaling. This app has truly transformed my life for the better. I am now more organized, productive, calm, and patient, positively impacting both my personal and professional life. ",
    //   author: "Chiranshi Baxi",
    //   img: chiru,
    // },
    // {
    //   content:
    //     "Balancing work and personal life is challenging. Nispand’s wellness workshops and journaling provide practical tools for well-being, boosting my focus, happiness, and balance.",
    //   author: "Kelly Mason",
    //   img: kelly,
    // },
    // {
    //   content:
    //     "Nispand has been a game-changer. The guided meditations and pranayama sessions have reduced my stress and boosted productivity. Reminders and mood check-ins keep me on track with my wellness goals, creating a healthier work environment.",
    //   author: "Kavita Rayirath",
    //   img: kavita,
    // },
    {
      content:
        "After struggling with anxiety and sleepless nights, I found Nispand. The guided meditations and solfeggio frequencies brought me peace almost instantly. The asana sessions are now part of my daily routine, and the music and stories help me wind down after a long day. Nispand has transformed my wellness journey, offering a holistic approach to mental and physical well-being. Highly recommended for anyone seeking an all-in-one wellness solution.",
      author: "Noa Deisadze",
      img: noa,
    },
    {
      content:
        "Nispand has revolutionized my health. The diet consultations improved my nutrition, and the guided meditations reduced my stress. The variety of content, from calming mantras to engaging stories, helps me sleep better. Nispand is a unique blend of traditional and modern wellness practices, making it essential for balance in life. It's more than just an app; it's a complete wellness companion.",
      author: "Salma Sandoval Gratta",
      img: newnew,
    },
  ];

  useEffect(() => {
    // Auto scroll to the next testimonial every 5 seconds
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Adjust the interval (in milliseconds) as needed

    // Clear the interval on component unmount to prevent memory leaks
    return () => clearInterval(interval);
  }, []); // Empty dependency array ensures this effect runs only once on mount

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
          <div className="para">
            {testimonials[currentTestimonialIndex].content}
          </div>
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
    </div>
  );
};

export default QuoteSection;
