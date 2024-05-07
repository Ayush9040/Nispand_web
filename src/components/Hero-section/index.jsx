import "./styles.scss";
import iphoneScreen from "../../assets/Icons/iphoneScreen.svg";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";
import mobHeroScreen from "../../assets/Icons/mob-heroScreen.svg";
import { useState } from "react";
import { tryForFree } from "./Api";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
 
const HeroSection = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("");

  const handlePhoneChange = (value, country) => {
    setCountryCode(country.dialCode);
    setPhoneNumber(value);
  };
  const removeCountryCode = (phoneNumber, countryCode) => {
    if (phoneNumber.startsWith(countryCode)) {
      return phoneNumber.substring(countryCode.length);
    } else {
      return phoneNumber;
    }
  };

  const handleSubmit = async () => {
    try {
      const cleanedPhoneNumber = removeCountryCode(phoneNumber, countryCode);
      await tryForFree({
        countryCode: "+" + countryCode,
        phoneNumber: cleanedPhoneNumber,
      });
      toast.success('Successfully submitted!');
      setPhoneNumber("");
    } catch (error) {
      toast.error('Please enter your mobile number');
      console.log(error);
    }
  };

  return (
    <>
      <div className="lines" id="home">
        <div className="hero-section">
          <div className="hero-sec-left">
            <div className="hero-head">Welcome to Nispand</div>
            <div className="hero-main-head">
              Mindfulness Practices for Daily Life
            </div>
            <div className="hero-para">
              Join Nispand and begin your transformative journey towards
              self-awareness, mindfulness, and personal growth. Uncover the
              immense potential within you and create a life filled with
              harmony, purpose, and serenity. Are you ready to awaken your true
              self?{" "}
            </div>
            <div className="input-field">
              <div className="phone-input">
                <PhoneInput
                  enableSearch={true}
                  country={"in"}
                  value={phoneNumber}
                  specialLabel={""}
                  onChange={handlePhoneChange}
                  autocomplete="off"
                />
                {/* <CustomPhoneInput /> */}
                <p>Enter your phone number with country code</p>
              </div>
              <button onClick={() => handleSubmit()}>Try for Free</button>
            </div>
          </div>
          <img
            className="mobHeroScreen"
            src={mobHeroScreen}
            alt="Mobile Hero Screen"
          />
          <div className="hero-sec-right">
            <div
              className="shadow"
              style={{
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
              className="screen"
              src={iphoneScreen}
              style={{
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                display: "inline-flex",
                position: "relative",
              }}
              alt="IPhone Screen"
            />
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};
export default HeroSection;
