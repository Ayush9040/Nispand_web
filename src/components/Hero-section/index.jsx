import "./styles.scss";
import iphoneScreen from "../../assets/Images/iphoneScreen.png";
const HeroSection = () => {
  return (
    <div className="hero-section">
      <div className="hero-sec-left">
        <div className="hero-head">Welcome to Nispand</div>
        <div className="hero-main-head">
          Mindfulness Practices for Daily Life
        </div>
        <div className="hero-para">
          Join Nispand and begin your transformative journey towards
          self-awareness, mindfulness, and personal growth. Uncover the immense
          potential within you and create a life filled with harmony, purpose,
          and serenity. Are you ready to awaken your true self?{" "}
        </div>
        <div className="input-field">
          <div className="phone-input">
            <input type="number" />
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
            boxShadow: "70px 70px 70px ",
            filter: "blur(70px)",
            position:"absolute"
          }}
        />
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          <img
            src={iphoneScreen}
            style={{
              width: 218.9,
              height: 473.99,
              left: 0,
              top: 0,
              position: "absolute",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              display: "inline-flex",
              zIndex: 1,
            }}
            alt="IPhone Screen"
          />
        </div>
      </div>
    </div>
  );
};
export default HeroSection;
