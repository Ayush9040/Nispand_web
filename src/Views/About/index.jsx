import React from "react";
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
  },
  {
    image: Hrishi,
    name: "Hrishi Yogendra",
    designation: "Director",
  },
  {
    image: Yogendra,
    name: "Shri Yogendra Ji",
    designation: "Founder",
  },
];

const readMoreClick = () => {
  window.location.href = "https://theyogainstitute.org/our-legacy/shree-yogendra-ji";
};

const About = () => {
  return (
    <div className="about">
      <div className="legacy">
        <div className="legacy-head">About Us</div>
        <h1>Our Legacy</h1>
        <article className="legacy-content">
          Nispand encompasses the futuristic vision of the 103 years’ old ‘The
          Yoga Institute’, headquartered in Mumbai, India. The vision is to help
          every person live a better life and sustain an ailment-free body by
          elucidating powerful, ancient Yogic techniques to achieve excellent
          physical, mental, and emotional harmony.
          <br />
          <br />
          The institute’s activities address all aspects of human wellbeing. As
          a recognition of its contribution to society, it received the Indian
          Prime Minister’s Award in the year 2018-19. Its internationally
          popular online and on-campus teacher training programs equip
          participants with the experience of depth and dimensions of Yoga.
          <br />
          <br />
          Nispand is the future and new vision of this rich legacy. Nispand
          signifies balance. “Ni” means to stop and “Spand” means vibrations
          (thoughts). Our minds continuously generate thoughts which prevent us
          from attaining that balance. The App helps you maintain a positive and
          equanimous state of mind, wherever you are.
        </article>
      </div>

      <div className="history">
        <img src={History} alt="History-group" />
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
              <p> Graduation rate</p>
            </div>
            <div className="achievement-item">
              <h1>10k</h1>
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
          <h1 className="team-head">Meet Our Team</h1>
          <p className="team-desc">
            Get acquainted with our exceptional team of experts, dedicated to
            guiding you on your journey towards holistic well-being.
          </p>
        </div>

        <div className="team-imgs">
          {imgData.map((item) => (
            <div className="team-img">
              <img src={item.image} alt={item.name} />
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
        <div className="founder-info">
          <p className="about-name">Shri Yogendra Ji</p>
          <p className="about-desig">founder and our inspiration</p>
          <p className="about-article">
            In 1918, Shri Yogendra ji, the Father of Modern Yoga Renaissance,
            founded The Yoga Institute in Mumbai to bring powerful Yogic
            techniques to householders. His teachings that help establish a
            connection with one’s true nature, and his well- researched
            techniques have inspired inception of the Nispand App.
          </p>
          <div className="read-more-btn" style={{ cursor: 'pointer'}} >
            <p className="text" onClick={readMoreClick}>Read More</p>
            <img src={ArrowIcon} alt="arrow icon" onClick={readMoreClick} />
          </div>
        </div>
        <div className="founder-img">
          <img className="img" src={Founder} alt="founder-yogendra" />
          <p>Shri Yogendra Ji</p>
          <div class="black-blur"></div>
        </div>
      </div>
    </div>
  );
};

export default About;
