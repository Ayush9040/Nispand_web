import React, { useEffect, useState } from "react";
import "./styles.scss";

const CommonBtnMob = ({ text, btnType, icon, isColor, btnBorder, btnAction, padding, alignContent }) => {
  const [width, setWidth] = useState('auto');

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      const newWidth = (400 < screenWidth && screenWidth <= 580) ? '450px' : (screenWidth <= 400 ? '320px' : '450px');
      setWidth(newWidth);
    };

    handleResize(); // Set initial width
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <button
        className={
          btnType === "solid" ? "global_btn solid" : "global_btn highlighted"
        }
        style={{ background: isColor, border: btnBorder, padding, width, alignContent, display: "flex", justifyContent: "center" }}
        onClick={btnAction}
      >
        <div className="global_btn_text">
          {icon && <img className="btn_img" src={icon} alt="icon" />}
          <span>{text}</span>
        </div>
      </button>
    </>
  );
};

export default CommonBtnMob;
