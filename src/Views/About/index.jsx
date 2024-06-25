import React, { useState } from "react";
import "./styles.scss";
import History from "../../assets/Images/AboutImages/History.png";
import Hansaji from "../../assets/Images/AboutImages/Hansaji.png";
import Hrishi from "../../assets/Images/AboutImages/Hrishi.png";
import Yogendra from "../../assets/Images/AboutImages/Yogendra.png";
import Founder from "../../assets/Images/AboutImages/Founder.png";
import ArrowIcon from "../../assets/Icons/ArrowIcon.svg";

const imgData = [
  {
    image: Hansaji,
    name: "Pujya Maa Dr. Hansaji",
    designation: "Co-founder, Mentor",
    description: "Dr. Hansaji Yogendra is a globally acclaimed Spiritual Yoga Guru and the Director of The Yoga Institute. She has mentored millions and conducted over 50,000 impactful sessions on yoga, wellness, and mental health. Dr. Hansa Ji has distilled her 50 years of experience in training minds into curating the Science of Nispand."
  },
  {
    image: Hrishi,
    name: "Hrishi Yogendra",
    designation: "Founder, Director",
    description: "Hrishi J Yogendra stands at the forefront of guiding The Yoga Institute in its noble mission, continuing its impressive 105-year legacy. As a modern spiritualist, visionary thought leader, and dedicated mentor, he has founded the Nispand App, with the aim of making health and wellness accessible to everyone."
  },
  {
    image: Yogendra,
    name: "Shri Yogendra Ji",
    designation: "Founder, The Yoga Institute",
    description: "In 1918, Shri Yogendra ji, the Father of Modern Yoga Renaissance,founded The Yoga Institute in Mumbai to bring powerful Yogic techniques to householders. His teachings that help establish a connection with one’s true nature, and his well- researched techniques have inspired inception of the Nispand App."
  },
];


const readMoreClick = () => {
  window.location.href = "https://theyogainstitute.org/our-legacy/shree-yogendra-ji";
};

const About = () => {

  const [selectedMember, setSelectedMember] = useState(null);

  const handleMemberClick = (index) => {
    setSelectedMember(index);
  };


  return (
    <div className="about">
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
        <img src={History} alt="History-group" />
        <div className="history-desc">
          <h4>
            Gain wisdom from a century-old institute leading the way in yoga.
          </h4>
          <p>105 Years of making a profound impact on people's lives.</p>
          <div className="achievements">
            <div className="achievement-item">
              <h1>10 Million+</h1>
              <p>Lives Transformed</p>
            </div>
            <div className="achievement-item">
              <h1>2 Lakh+</h1>
              <p> Teachers Trained</p>
            </div>
            <div className="achievement-item">
              <h1>50+ </h1>
              <p>Transformative Courses</p>
            </div>
            <div className="achievement-item">
              <h1>5M+</h1>
              <p>Social Media Followers</p>
            </div>
          </div>
        </div>
      </div>

      <div className="team">
        <div className="team-headers">
          <h1 className="team-head">Know Our Visionaries.</h1>
          <p className="team-desc">
            Know the great minds dedicated to transforming lives and fostering holistic well-being for all.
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

        {/* <div className='team-imgs'>
          <div className="team-img">
            <img src={Hansaji} alt="Pujya Maa Dr. Hansaji" />
            <p className='team-name'>Pujya Maa Dr. Hansaji</p>
            <p className='team-designation'>Co-founder, Mentor</p>
          </div>
          <div className="team-img">
            <img src={Hrishi} alt="Hrishi Yogendra" />
            <p className='team-name'>Hrishi Yogendra</p>
            <p className='team-designation'>Director</p>
          </div>
          <div className="team-img">
            <img src={Yogendra} alt="Yogendra" />
            <p className='team-name'>Shri Yogendra Ji</p>
            <p className='team-designation'>Founder</p>
          </div>
        </div> */}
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
            <p className="about-desig">Founder and our inspiration</p>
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
