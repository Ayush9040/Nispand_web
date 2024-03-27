// import React from 'react';
import React, { useState } from "react";
import CommonBtn from "../../components/CommonBtn";
import CommonBtnMob from "../../components/CommonBtnMob";
import CommonBtnMobGS from "../../components/CommonBtnMobGS";
// import Navbar from "../../components/Navbar";
import "./styles.scss";
import playBtn from "../../assets/Icons/play-circle.svg";
import businessImg from "../../assets/Images/highlight1.png";
import logo from "../../assets/Icons/Logomark.svg";
import logo1 from "../../assets/Icons/Logomark1.svg";
import logo2 from "../../assets/Icons/Logomark2.svg";
import logo3 from "../../assets/Icons/Logomark3.svg";
import logo4 from "../../assets/Icons/Logomark4.svg";
import logo5 from "../../assets/Icons/Logomark5.svg";
import meditation from "../../assets/Images/nisBusi.png";
import zap from "../../assets/Icons/zap.svg";
import mail from "../../assets/Icons/mail.svg";
import barChart from "../../assets/Icons/bar-chart-2.svg";
import AvatarImage from "../../assets/Icons/AvatarImage.svg";
import Meditation from '../../components/BusinessComp/Meditation';
import Join from '../../components/BusinessComp/Join';
import Journey from '../../components/BusinessComp/Journey';
import AskQues from '../../components/BusinessComp/AskQues';
import Pricing from '../../components/BusinessComp/Pricing'
// import FooterSection from "../../components/Footer-section";
import { useNavigate } from "react-router-dom";

const BusinessPage = () => {
  const navigate = useNavigate();

  const btnAction = () => {
    window.location.href = "https://business.nispand.com/auth/login";
  };
  return (
    <>
      <div className="business_page">
        <section className="business_welcome">
          <div className="busi_heading">Welcome to Nispand Business</div>
          <div className="busi_heading-mob">Beautiful analytics to grow smarter</div>
          <div className="busi_sub_heading">
            Unlock Peak Performance: Destress, Boost Productivity, and Enhance
            Focus.
          </div>
          <div className="busi_sub_heading-mob">
          Powerful, self-serve product and growth analytics to help you convert, engage, and retain more users. Trusted by over 4,000 startups.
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
              padding="16px 28px"
            />
            <CommonBtn
              btnType="solid"
              text="Sign up"
              padding="16px 28px"
              isColor="#1C3879"
              btnAction={btnAction}
            />
          </div>
          <div className="busi_btn_div-mob">
          <CommonBtnMob
              btnType="solid"
              text="Sign up"
              padding="16px 28px"
              isColor="#7F56D9"
              btnAction={btnAction}
              width="400px"
              alignContent="center"
            />
          </div>
          <div className="busi_btn_div_2">
            <CommonBtn
              btnType="solid"
              text="Sign up"
              padding="16px 295px"
              isColor="#1C3879"
            />
          </div>
          <div className="busi_img_sec">
            <div className="busi_img">
              <img src={businessImg} alt="businessImg" />
            </div>
            <div className="logo_div">
              <div className="company">
                Join 4,000+ companies already growing
              </div>
              <div className="logo_sec">
                <div className="logo_text_div">
                  <img src={logo} alt="logo" />
                  <div className="logo_text">Layers</div>
                </div>
                <div className="logo_text_div">
                  <img src={logo1} alt="logo1" />
                  <div className="logo_text">Sisypus</div>
                </div>
                <div className="logo_text_div">
                  <img src={logo2} alt="logo2" />
                  <div className="logo_text">Cirooles</div>
                </div>
                <div className="logo_text_div">
                  <img src={logo3} alt="logo3" />
                  <div className="logo_text">Catalog</div>
                </div>
                <div className="logo_text_div">
                  <img src={logo4} alt="logo4" />
                  <div className="logo_text">Quotient</div>
                </div>
                <div className="logo_text_div">
                  <img src={logo5} alt="logo5" />
                  <div className="logo_text">Hourglass</div>
                </div>
              </div>
            </div>
          </div>

          <Meditation />
          <Join />
          <Journey />
          <Pricing />
          <AskQues />
        </section>
      </div>
    </>
  );
};

export default BusinessPage;
