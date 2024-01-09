import "./styles.scss";
import FeatureIcon from "../../assets/Icons/FeatureIcon.svg";
import HolisticScreen from "../../assets/Icons/holisticScreen.svg";
import BodyIcon from "../../assets/Icons/BodyIcon.svg";
import BodyScreen from "../../assets/Icons/iPhoneBodyScreen.svg";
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
            <div className="sub-head">Unlock Yourself</div>
            <div className="para">
              Embrace the power of Nispand on your fingertips and embark on your
              journey of self-discovery today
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
            <div className="head">Holistic Meditations for Inner Peace</div>
            <div className="para">
              Immerse yourself in a collection of soothing guided meditations
              that cater to various aspects of your well-being.
              <ul>
                <li>
                  Whether you seek stress relief, improved focus, or emotional
                  healing, our expertly crafted meditations will guide you to a
                  state of deep relaxation.
                </li>
                <li>
                  Connect with your inner self, tap into your intuition, and
                  cultivate a peaceful mindset through our diverse range of
                  meditation practices.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="body-sec">
        <div className="left-sec">
          <img src={BodyIcon} alt="Body Icon" />
          <div className="head">Energise with Daily Yoga Asanas</div>
          <div className="para">
            Dive into the world of yoga with a dedicated section on the Nispand
            App.
            <ul>
              <li>
                Experience the transformative power of ancient yogic postures,
                right at your fingertips.
              </li>
              <li>
                From beginner-friendly sequences to advanced poses, our app
                offers a comprehensive library of curated asana practices to
                suit all levels and goals.
              </li>
            </ul>
          </div>
        </div>
        <div className="right-sec">
          <div className="img-container">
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
              Kickstart Your Wellness Journey With Nutri-Clinic and Counselling
              Services
            </div>
            <div className="para">
              Experience the convenience of comprehensive wellness support right
              at your fingertips.
              <ul>
                <li>
                  Our app provides a seamless platform that combines live
                  consultations, a diet clinic, and easy booking for
                  masterclasses and home sessions.
                </li>
                <li>
                  Elevate your well-being through personalized guidance, expert
                  advice, and immersive experiences, all within a single,
                  user-friendly interface.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="body-sec">
        <div className="left-sec">
          <img src={DailyProgramIcon} alt="Body Icon" />
          <div className="head">Elevate Your Daily Practice</div>
          <div className="para">
            Unlock a journey of self-care with customised asanas, meditations,
            and sffirmations every day.
            <ul>
              <li>
                Embrace the power of Nispand and embark on your journey of
                self-discovery today.
              </li>
              <li>
                Hold yourself accountable by daily trackers and reminders to
                ensure you don’t miss out on your regular practice.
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
