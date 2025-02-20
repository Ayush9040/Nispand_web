import "./styles.scss";
import iphoneScreen from "../../assets/Icons/homeSS.webp";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";
import mobHeroScreen from "../../assets/Icons/mob-heroScreen.svg";
import { useEffect, useState } from "react";
import { tryForFree } from "./Api";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AppStore from "../../assets/Icons/AppStore.svg";
import PlayStore from "../../assets/Icons/PlayStore.svg";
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
  useEffect(() => {    // Create the first script tag for WebPage schema
    const script1 = document.createElement('script');
    script1.type = 'application/ld+json';
    script1.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Nispand: Wellness Superapp",
      "description": "Nispand offers over 1000+ guided meditations, 500+ yogasanas, daily live yoga classes, and personalized 1-on-1 consultations with dieticians, and yoga gurus.",
      "url": "https://nispand.com/",
      "publisher": {
        "@type": "Organization",
        "name": "Nispand",
        "url": "https://nispand.com/"
      }
    });

    // Create the second script tag for Product schema
    const script2 = document.createElement('script');
    script2.type = 'application/ld+json';
    script2.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Nispand: Wellness Superapp",
      "image": "https://nispand.com/static/media/homeSS.aca0e80e3caea37557f5.webp",
      "category": "Yoga & Meditation",
      "brand": {
        "@type": "Brand",
        "name": "Healthcare",
        "url": "https://nispand.com/"
      },
      "description": "Nispand offers over 1000+ guided meditations, 500+ yogasanas, daily live yoga classes, and personalized 1-on-1 consultations with dieticians, and yoga gurus.",
      "url": "https://nispand.com",
      "offers": {
        "@type": "Offer",
        "url": "https://nispand.com",
        "seller": {
          "@type": "Organization",
          "name": "Nispand"
        },
        "priceCurrency": "INR",
        "price": "0",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition"
      }
    });

    // Append the script tags to the head of the document
    document.head.appendChild(script1);
    document.head.appendChild(script2);

    // Cleanup: Remove the script tags when the component is unmounted
    return () => {
      document.head.removeChild(script1);
      document.head.removeChild(script2);
    };
  }, []);  // Empty dependency array to run this only once when the component mounts

  return (
    <>
      <div className="lines" id="home">
        <div className="hero-section">
          <div className="hero-sec-left">
            <div className="hero-head">Welcome to Nispand</div>
            <div className="hero-main-head">
              Where you practice wellness, everyday.
            </div>
            <div className="hero-para">
              Join Nispand and begin the journey of your dreams! 10 mins/day is all it takes to transform your life. Serenity, flexibility and inner harmony await you on the other side…{" "}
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
              <button onClick={() => handleSubmit()}>Begin now</button>
            </div>
            <div className="buttons_store">
              <img src={AppStore} alt="App Store Logo" className="store-img" onClick={() => window.open("https://apps.apple.com/in/app/nispand-meditation-and-sleep/id1609608907")} />
              <img src={PlayStore} alt="Play Store Logo" className="store-img" onClick={() => window.open("https://play.google.com/store/apps/details?id=com.nispand.com&hl=en_IN&gl=US")} />
            </div>
          </div>
          <img
            className="mobHeroScreen"
            src={mobHeroScreen}
            alt="Mobile Hero Screen"
          />
          <div className="buttons_store_mobile">
            <img src={AppStore} alt="App Store Logo" className="store-img" onClick={() => window.open("https://apps.apple.com/in/app/nispand-meditation-and-sleep/id1609608907")} />
            <img src={PlayStore} alt="Play Store Logo" className="store-img" onClick={() => window.open("https://play.google.com/store/apps/details?id=com.nispand.com&hl=en_IN&gl=US")} />
          </div>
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
