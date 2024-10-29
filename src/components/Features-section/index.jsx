import "./styles.scss";
import FeatureIcon from "../../assets/Icons/FeatureIcon.svg";
import HolisticScreen from "../../assets/Icons/holisticScreen.webp";
import BodyIcon from "../../assets/Icons/BodyIcon.svg";
import BodyScreen from "../../assets/Icons/iPhoneBodyScreen.jpg";
import CounsellingIcon from "../../assets/Icons/counsellingIcon.svg";
import CounsellingScreen from "../../assets/Icons/iPhoneCounsellingScreen.svg";
import DailyProgramIcon from "../../assets/Icons/dailyProgramIcon.svg";
import DailyProgramScreen from "../../assets/Icons/iPhoneDailyProgramScreen.svg";

const FeaturesSection = () => {
  return (
    <div className="features-sec-container">
      <div className="features-sec">
        <div className="content-container">
          <div className="content">
            <div className="heading">Features</div>
            <div className="sub-head">Unlock your best self.</div>
            <div className="para">
            Experience the power of Nispand on your fingertips as you embrace holistic living  <br/>in your daily life
            </div>
          </div>
        </div>
      </div>
      <div className="holistic-sec">
        <div className="left-sec">
          <div className="img-container">
            <img src={HolisticScreen} alt="Holistic Screen" />
          </div>
        </div>
        <div className="holistic-right-sec">
          <img src={FeatureIcon} alt="Feature Icon" />
          <div className="holistic-content">
            <div className="head">Meditations for everyday life.</div>
            <div className="para">
            Immerse yourself in 1000+ meditations suited for every aspect of your well-being:
              <ul>
                <li>
                Ancient techniques of pranayama and mantras.
                </li>
                <li>
                Scientific methods of solfeggio frequencies and binaural beats for inner calm.
                </li>
                <li>
                Sleep better with our short stories and nature soundtrack.
                </li>
                <li>
                Improve your relationships, career or personal growth with curated tracks.
                </li>
              </ul>
              Whether you seek stress relief, improved focus, or emotional healing, our expertly crafted meditations will guide you to a state of deep relaxation and mental clarity.
            </div>
          </div>
        </div>
      </div>
      <div className="body-sec">
        <div className="left-sec">
          <img src={BodyIcon} alt="Body Icon" />
          <div className="head">Asanas for your body, mind and soul</div>
          <div className="para">
          Experience the transformative power of ancient yogic postures, right at your fingertips.<br/> 
          Dive into the world of yoga with a dedicated section on the Nispand App offering:

            <ul>
              <li>
              Goal-based daily program
              </li>
              <li>
              Beginner friendly asanas
              </li>
              <li>
              Courses for in-depth practice
              </li>
              <li>
              Curated exercises to combat lifestyle illnesses
              </li>
              <li>
              Sessions to boost skin, hair and gut health
              </li>
            </ul>
          </div>
        </div>
        <div className="right-sec">
          <div className="img-container-bdy">
            <img src={BodyScreen} alt="IPhone Body Screen" />
          </div>
        </div>
      </div>
      <div className="holistic-sec">
        <div className="left-sec">
          <div className="img-container">
            <img src={CounsellingScreen} alt="Counselling Screen" />
          </div>
        </div>
        <div className="holistic-right-sec">
          <img src={CounsellingIcon} alt="Counselling Icon" />
          <div className="holistic-content">
            <div className="head">
            We believe in hyper personalisation to craft a health journey that’s uniquely yours 
            </div>
            <div className="para">
              Experience the convenience of comprehensive wellness support right
              at your fingertips.
              <ul>
                <li>
                Nispand enables you to book live consultations, a diet and nutrition clinic, masterclasses and home yoga sessions.
                </li>
                <li>
                Elevate your well-being through personalized guidance, therapy, counseling and more…
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="body-sec">
        <div className="left-sec">
          <img src={DailyProgramIcon} alt="Body Icon" />
          <div className="head">Habit building with Nispand</div>
          <div className="para">
          Our offering is to help you live a healthy life, everyday through:
            <ul>
              <li>
              Curated daily program
              </li>
              <li>
              Daily live sessions
              </li>
              <li>
              Accountability reminders
              </li>
              <li>
              Journaling and emotional check-in
              </li>
              <li>
              Goals and awards to celebrate small victories!
              </li>
              
            </ul>
          </div>
        </div>
        <div className="right-sec">
          <div className="img-container">
            <img src={DailyProgramScreen} alt="IPhone Body Screen" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default FeaturesSection;
