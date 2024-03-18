import React, { useState } from "react";
import "./styles.scss";
import data from './countries.json';

const CustomPhoneInput = () => {
  const [selectedCountry, setSelectedCountry] = useState(data[0]);

  const handleCountryChange = (country) => {
    setSelectedCountry(country);
  };

  return (
    <div className="custom-phone-input">
      <select
        value={selectedCountry.dial_code}
        onChange={(e) =>
          handleCountryChange(
            data.find((country) => country.dial_code === e.target.value)
          )
        }
      >
        {data.map((country) => (
          <option key={country.dial_code} value={country.dial_code}>
            {` ${country.code}`}
          </option>
        ))}
      </select>
      <input
        type="text"
        value={selectedCountry.dial_code}
        onChange={(e) => setSelectedCountry({ ...selectedCountry, dial_code: e.target.value })}
      />
    </div>
  );
};

export default CustomPhoneInput;
