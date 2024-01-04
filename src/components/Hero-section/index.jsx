import "./styles.scss";
import iphoneScreen from "../../assets/Icons/iphoneScreen.svg";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";
import NispandLogo from "../../assets/Images/NispandLogo.png";
import { Link } from "react-scroll";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  const handleNavigation = (num) => {
    switch (num) {
      case 1:
        navigate("/");
        break;
      case 2:
        navigate("/about");
        break;
      case 3:
        navigate("/business");
        break;
      default:
    }
  };

  return (
    <div className="lines">
      {/* <nav>
        <div className="nav-container">
          <div className="nav-wrapper">
            <div className="nav-left-section">
              <div className="nispandLogo">
                <img src={NispandLogo} alt="Nispand Logo" />
              </div>
              <div className="nav-items">
                <div className="nav-item" onClick={() => handleNavigation(1)}>
                  Home
                </div>
                <div className="nav-item" onClick={() => handleNavigation(2)}>
                  About Us
                </div>
                <Link to="pricing" smooth={true} duration={500}>
                  <div className="nav-item">Pricing</div>
                </Link>
                <div className="nav-item" onClick={() => handleNavigation(3)}>
                  Business
                </div>
              </div>
            </div>
            <div className="nav-right-section">
              <button className="partner-login">Partner LogIn</button>
              <button className="download-btn">Download Nispand</button>
            </div>
          </div>
        </div>
      </nav> */}
      <div className="hero-section">
        <div className="hero-sec-left">
          <div className="hero-head">Welcome to Nispand</div>
          <div className="hero-main-head">
            Mindfulness Practices for Daily Life
          </div>
          <div className="hero-para">
            Join Nispand and begin your transformative journey towards
            self-awareness, mindfulness, and personal growth. Uncover the
            immense potential within you and create a life filled with harmony,
            purpose, and serenity. Are you ready to awaken your true self?{" "}
          </div>
          <div className="input-field">
            <div className="phone-input">
              <PhoneInput country={"in"} />
              <p>Enter your phone number with country code</p>
            </div>
            <button>Try for Free</button>
          </div>
        </div>
        <div className="hero-sec-right">
          <div
            style={{
              width: 564,
              height: 467,
              background:
                "linear-gradient(90deg, rgba(68, 187.68, 255, 0.30) 0%, rgba(68, 176.46, 255, 0.30) 23%, rgba(255, 68, 236.30, 0.30) 49%, rgba(255, 68, 236.30, 0.30) 74%, rgba(255, 103.19, 93.50, 0.30) 100%)",
              filter: "blur(70px)",
              position: "absolute",
              alignItems: "center",
              justifyContent: "center",
              display: "flex",
            }}
          />
          <img
            src={iphoneScreen}
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              display: "inline-flex",
              position: "relative",
              top: 45.5,
            }}
            alt="IPhone Screen"
          />
        </div>
      </div>
    </div>
  );
};
export default HeroSection;
