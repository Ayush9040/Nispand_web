import React from "react";
import "./styles.scss";

const CommonBtnMob = ({ text, btnType, icon, isColor, btnBorder, btnAction, padding, width, alignContent }) => {
  return (
    <>
      <button
        className={
          btnType === "solid" ? "global_btn solid" : "global_btn highlighted"
        }
        style={{ background: isColor, border: btnBorder , padding : padding, width : width, alignContent : alignContent , display: "flex", justifyContent: "center"}}
        onClick={btnAction}
      >
        <div className="global_btn_text">
          {icon && <img className="btn_img" src={icon} />}
          <span> {text}</span>
        </div>
      </button>
    </>
  );
};

export default CommonBtnMob;
