import { useNavigate } from "react-router-dom";
import NispandLogo from "../../assets/Images/NispandLogo.png";
import "./styles.scss";
import React,{useState,useEffect} from "react";

const Navbar = () => {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 0;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <nav className={`${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-wrapper">
          <div className="nav-left-section">
            <div className="nispandLogo">
              <img src={NispandLogo} alt="Nispand Logo" />
            </div>
            <div className="nav-items">
              <p className="nav-item">Home</p>
              <p className="nav-item">About Us</p>
              <p className="nav-item">Pricing</p>
              <p className="nav-item" onClick={()=>navigate('/business')} >Business</p>
            </div>
          </div>
          <div className="nav-right-section">
            <button className="partner-login">Partner LogIn</button>
            <button className="download-btn">Download Nispand</button>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
