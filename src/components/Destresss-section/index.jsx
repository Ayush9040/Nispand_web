import "./styles.scss";
import BusinessApp from "../../assets/Icons/BusinessApp.svg";
import Com from "../../assets/Icons/Com.png";
import BusinessAppMob from "../../assets/Icons/mob-BusinessApp.svg";

const DestressSection = () => {
  return (
    <div className="destress-sec">
      <div className="bg">
        <div className="destress-heading">
          <div className="main-head">
            Unlock Peak Performance With Nispand Business{" "}
            <span className="destress">Destress</span>,{" "}
            <span className="boost">Boost Productivity</span>, and{" "}
            <span className="focus">Enhance Focus</span>
          </div>
          <div className="para">
          Empower your workforce with tools they deserve. Productivity,reduced stress and better focus are a few clicks away

          Invest in your future with the transformative power of meditation and fitness through our 1000+ audio - video libraries. We offer scientifically curated wellness programs designed to enhance productivity, well-being, and collaboration within your business environment. 

          </div>
          <a href="https://business.nispand.com/auth/login" target="_blank">
          <button className="explore-btn">Explore More</button>
          </a>
        </div>
        <div className="shadow">
          <img className="business" src={BusinessApp} alt="Business App" />
          <img
            className="business1"
            src={BusinessAppMob}
            alt="Mobile Business App"
          />
          <img className="com" src={Com} alt="Com" />
        </div>
      </div>
    </div>
  );
};
export default DestressSection;
