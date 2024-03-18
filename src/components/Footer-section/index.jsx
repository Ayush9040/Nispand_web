import "./styles.scss";
import NispandLogo from "../../assets/Images/NispandLogo.png";
import AppStore from "../../assets/Icons/AppStore.svg";
import PlayStore from "../../assets/Icons/PlayStore.svg";
import TwitterIcon from "../../assets/Icons/TwitterIcon.svg";
import LinkedInIcon from "../../assets/Icons/LinkedInIcon.svg";
import FacebookIcon from "../../assets/Icons/FacebookIcon.svg";
import GithubIcon from "../../assets/Icons/GithubIcon.svg";
import HandsIcon from "../../assets/Icons/HandsIcon.svg";
import DribbleIcon from "../../assets/Icons/DribbleIcon.svg";
import { useNavigate } from "react-router-dom";

const FooterSection = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleNavigation = (num) => {
    switch (num) {
      case 1:
        navigate("/about");
        // window.scrollTo(0, 0);
        break;
      case 2:
        navigate("/business");
        // window.scrollTo(0, 0);
        break;
      case 3:
        navigate("/privacy");
        // window.scrollTo(0, 0);
        break;
      case 4:
        navigate("/terms");
        // window.scrollTo(0, 0);
        break;
        case 6:
        navigate("/blog");
        break;
      case 5:
        navigate("/contact");
        // window.scrollTo(0, 0);
        break;
      default:
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth", duration: 1000 });
  };

  return (
    <div>
      <div className="footer-main-sec">
        <div className="left-sec">
          <img src={NispandLogo} alt="Nispand Logo" />
          <div className="text">
            Join Nispand and begin your transformative journey towards
            self-awareness, mindfulness, and personal growth.
          </div>
        </div>
        <div className="right-sec">
          <div className="headings">
            <div className="head">COMPANY</div>
            <div className="sub-head" onClick={handleScrollToTop}>
              Home
            </div>
            {/* <div className="sub-head" onClick={() => handleNavigation(6)}>
              Blogs
            </div> */}
            <div className="sub-head" onClick={() => handleNavigation(1)}>
              About Us
            </div>
            <div className="sub-head" onClick={() => handleNavigation(2)}>
              Nispand Business
            </div>
            <div className="sub-head" onClick={() => handleNavigation(5)}>
            Contact
            </div>
          </div>
          <div className="headings">
            <div className="head">POLICIES</div>
            <div className="sub-head" onClick={() => handleNavigation(4)}>
              Terms and Conditions
            </div>
            <div className="sub-head" onClick={() => handleNavigation(3)}>
              Privacy Policy
            </div>
            <div className="sub-head">Terms of Use</div>
          </div>
          <div className="buttons">
            <img src={AppStore} alt="App Store Logo" />
            <img src={PlayStore} alt="Play Store Logo" />
          </div>
        </div>
      </div>
      <div className="link-sec">
        <div className="text">© {currentYear} Nispand All rights reserved.</div>
        <div className="social-icons">
          <img src={TwitterIcon} alt="Twitter Icon" onClick={()=>window.open("https://twitter.com/NispandApp", "_blank")} />
          <img src={LinkedInIcon} alt="LinkedIn Icon" onClick={()=>window.open("https://www.linkedin.com/company/nispand/about/", "_blank")}/>
          <img src={FacebookIcon} alt="Facebook Icon" onClick={()=>window.open("https://www.facebook.com/Nispand.TheYogaInstitute", "_blank")}/>
          <img src={GithubIcon} alt="Github Icon" />
          <img src={HandsIcon} alt="Hands Icon" />
          <img src={DribbleIcon} alt="Dribble Icon" />
        </div>
      </div>
    </div>
  );
};
export default FooterSection;
