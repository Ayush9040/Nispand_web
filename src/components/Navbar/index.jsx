import { useNavigate } from "react-router-dom";
import NispandLogo from "../../assets/Images/NispandLogo.png";
import "./styles.scss";
import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import Hamburger from "../../assets/Icons/Hamburger.svg";

const Navbar = () => {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 0;
      setScrolled(isScrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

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
    <nav className={`${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div className="nav-wrapper">
          <div className="nav-left-section">
            <div className="nispandLogo">
              <img src={NispandLogo} alt="Nispand Logo" onClick={() => handleNavigation(1)} />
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
          <img className="hamburger" src={Hamburger} alt="Hamburger icon" />
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
