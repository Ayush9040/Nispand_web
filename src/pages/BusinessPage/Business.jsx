// import React from 'react';
import React from "react";
import CommonBtn from "../../components/CommonBtn";
import Navbar from "../../components/Navbar";
import "./styles.scss";
import playBtn from "../../assets/Icons/play-circle.svg";
import businessImg from '../../assets/Images/highlight1.png'

const BusinessPage = () => {
  return (
    <>
      <div className="business_page">
        <Navbar />
        <section className="business_welcome">
          <div className="busi_heading">Welcome to Nispand Business</div>
          <div className="busi_sub_heading">
            Unlock Peak Performance: Destress, Boost Productivity, and Enhance
            Focus.
          </div>
          <div className="busi_sub_heading">
            Trusted by premier institutions and fortune 500 companies
          </div>
          <div className="busi_btn_div">
            <CommonBtn
              btnType="highlighted"
              text="Demo"
              isColor="#fff"
              icon={playBtn}
              btnBorder="1px solid #D0D5DD"
              padding='16px 28px'
            />
            <CommonBtn btnType="solid" text="Sign up" padding='16px 28px' />
          </div>
          <div className="busi_img_sec">
            <div className="busi_img">
            <img src={businessImg} alt="businessImg" />
            </div>
            
          </div>
        </section>
       
      </div>
    </>
  );
};

export default BusinessPage;
