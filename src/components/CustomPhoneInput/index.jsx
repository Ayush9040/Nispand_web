import React, { useState } from "react";
import "./styles.scss";

const CustomPhoneInput = () => {
  const [selectedCountry, setSelectedCountry] = useState("in"); 

  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);
  };

  const handlePhoneNumberChange = (e) => {
    console.log("Phone number:", e.target.value);
  };

  return (
    <div className="phone-cont">
      <div>
        <select
          value={selectedCountry}
          onChange={handleCountryChange}
          className="phone-code"
        >
          <option value="in">IN</option>
          <option value="us">US</option>
          <option value="uk">UK</option>
          <option value="au">AU</option>
        </select>
      </div>
      <div>
        <input
          type="tel"
          placeholder="+1 (555) 000-0000"
          onChange={handlePhoneNumberChange}
          className="input-cont"
        />
      </div>
    </div>
  );
};

export default CustomPhoneInput;
