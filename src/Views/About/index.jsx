import React, { useState } from "react";
import "./styles.scss";
import History from "../../assets/Images/AboutImages/History.png";
import Hansaji from "../../assets/Images/AboutImages/Hansaji.png";
import Hrishi from "../../assets/Images/AboutImages/Hrishi.png";
import Yogendra from "../../assets/Images/AboutImages/Yogendra.png";
import Founder from "../../assets/Images/AboutImages/Founder.png";
import ArrowIcon from "../../assets/Icons/ArrowIcon.svg";
import { Helmet } from 'react-helmet';
const imgData = [
  {
    image: Hansaji,
    name: "Pujya Maa Dr. Hansaji",
    designation: "Co-Founder, Mentor",
    description: "Dr. Hansaji Yogendra is a globally acclaimed Spiritual Yoga Guru and the Director of The Yoga Institute. She has mentored millions and conducted over 50,000 impactful sessions on yoga, wellness, and mental health. Dr. Hansa Ji has distilled her 50 years of experience in training minds into curating the Science of Nispand.",
    profileLink: "https://theyogainstitute.org/our-legacy/dr-hansaji-yogendra"
  },
  {
    image: Hrishi,
    name: "Hrishi Yogendra",
    designation: "Director",
    description: "Hrishi J Yogendra stands at the forefront of guiding The Yoga Institute in its noble mission, continuing its impressive 105-year legacy. As a modern spiritualist, visionary thought leader, and dedicated mentor, he has founded the Nispand App, with the aim of making health and wellness accessible to everyone.",
    profileLink: "https://theyogainstitute.org/our-legacy/hrishi-ji"
  },
  {
    image: Yogendra,
    name: "Shri Yogendra Ji",
    designation: "Founder",
    description: "In 1918, Shri Yogendra ji, the Father of Modern Yoga Renaissance, founded The Yoga Institute in Mumbai to bring powerful Yogic techniques to householders. His teachings that help establish a connection with one’s true nature, and his well-researched techniques have inspired inception of the Nispand App.",
    profileLink: "https://theyogainstitute.org/our-legacy/shree-yogendra-ji"
  }
];

const About = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const handleMemberClick = (index) => {
    setSelectedMember(index);
  };

  const readMoreClick = () => {
    if (selectedMember !== null) {
      window.location.href = imgData[selectedMember].profileLink;
    }
  };

  return (
    <div className="about">
      <Helmet>
        <title>Our Visionaries - Nispand: Wellness Superapp</title>
        <meta name="description" content="Produced from the expertise of 105-year old legacy & tradition of The Yoga Institute, Mumbai, using the cutting-edge research in spirituality & neuro-science." />
      </Helmet>
      <div className="legacy">
        <div className="legacy-head">About Us</div>
        <h1>Our Legacy</h1>
        <article className="legacy-content">
          Nispand encompasses the futuristic vision of the 105 years old ‘The Yoga Institute’, headquartered in Mumbai, India. The vision is to help every person live a better life and sustain an ailment-free body by elucidating powerful, ancient Yogic techniques to achieve excellent physical, mental, and emotional harmony.
          <br />
          <br />
          The institute’s activities address all aspects of human wellbeing. As a recognition of its contribution to society, it received the Indian Prime Minister’s Award in the year 2018-19. Its internationally popular online and on-campus teacher training programs equip participants with the experience of depth and dimensions of Yoga.
          <br />
          <br />
          Nispand is the future and new vision of this rich legacy. Nispand signifies balance. “Ni” means to stop and “Spand” means vibrations (thoughts). Our minds continuously generate thoughts which prevent us from attaining that balance. The App helps you maintain a positive and equanimous state of mind, wherever you are.
        </article>
      </div>

      <div className="history">
        <img src={History} alt="History-group" className="history-img" />
        <div className="history-desc">
          <h4>
            Gain wisdom from a century-old institute leading the way in yoga.
          </h4>
          <p>100 year old rich history on yoga education.</p>
          <div className="achievements">
            <div className="achievement-item">
              <h1>400+</h1>
              <p>Courses completed</p>
            </div>
            <div className="achievement-item">
              <h1>600%</h1>
              <p>Graduation rate</p>
            </div>
            <div className="achievement-item">
              <h1>10k+</h1>
              <p>Students</p>
            </div>
            <div className="achievement-item">
              <h1>200+</h1>
              <p>5-star reviews</p>
            </div>
          </div>
        </div>
      </div>

      <div className="team">
        <div className="team-headers">
          <h1 className="team-head">Meet our team</h1>
          <p className="team-desc">
            Get acquainted with our exceptional team of experts, dedicated to guiding you on your journey towards holistic well-being.
          </p>
        </div>

        <div className="team-imgs">
          {imgData.map((item, index) => (
            <div className="team-img" key={item.name} onClick={() => handleMemberClick(index)}>
              <img src={item.image} alt={item.name} className="team-photo" />
              <p className="team-name">{item.name}</p>
              <p className="team-designation">{item.designation}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-founder">
        {selectedMember !== null ? (
          <div className="founder-info">
            <p className="about-name">{imgData[selectedMember].name}</p>
            <p className="about-desig">{imgData[selectedMember].designation}</p>
            <p className="about-article">{imgData[selectedMember].description}</p>
            <div className="read-more-btn" style={{ cursor: 'pointer' }}>
              <p className="text" onClick={readMoreClick}>Read More</p>
              <img src={ArrowIcon} alt="arrow icon" onClick={readMoreClick} />
            </div>
          </div>
        ) : (
          <div className="founder-info">
            <p className="about-name">Shri Yogendra Ji</p>
            <p className="about-desig">founder and our inspiration</p>
            <p className="about-article">
              In 1918, Shri Yogendra ji, the Father of Modern Yoga Renaissance,
              founded The Yoga Institute in Mumbai to bring powerful Yogic
              techniques to householders. His teachings that help establish a
              connection with one’s true nature, and his well-researched
              techniques have inspired the inception of the Nispand App.
            </p>
            <div className="read-more-btn" style={{ cursor: 'pointer' }}>
              <p className="text" onClick={readMoreClick}>Read More</p>
              <img src={ArrowIcon} alt="arrow icon" onClick={readMoreClick} />
            </div>
          </div>
        )}

        {selectedMember !== null ? (
          <div className="founder-img">
            <img className="img" src={imgData[selectedMember].image} alt={imgData[selectedMember].name} />
            <p>{imgData[selectedMember].name}</p>
            <div className="black-blur"></div>
          </div>
        ) : (
          <div className="founder-img">
            <img className="img" src={Founder} alt="founder-yogendra" />
            <p>Shri Yogendra Ji</p>
            <div className="black-blur"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default About;
