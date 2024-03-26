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
import AvatarImage from "../../assets/Icons/AvatarImage.svg";
import barChart from "../../assets/Icons/bar-chart-2.svg";
// import FooterSection from "../../components/Footer-section";
import { useNavigate } from "react-router-dom";

const BusinessPage = () => {
  const [selectedRange, setSelectedRange] = useState(0);
  const navigate = useNavigate();

  const handleRangeChange = (event) => {
    const value = parseInt(event.target.value, 10);
    setSelectedRange(value);
  };

  const btnAction = () => {
    window.location.href = "https://business.nispand.com/auth/login";
  };

  const renderCharges = () => {
    switch (selectedRange) {
      case 1:
        return (
          <>
            <div className="amt_div">
              <div className="amt">500</div>
              <div className="amt_text">Charges per month</div>
            </div>
            <div className="line"></div>
            <div className="amt_div">
              <div className="amt">₹720.00</div>
              <div className="amt_text">Estimated monthly cost</div>
            </div>
          </>
        );
      case 2:
        return (
          <>
            <div className="amt_div">
              <div className="amt">1000</div>
              <div className="amt_text">Charges per month</div>
            </div>
            <div className="line"></div>
            <div className="amt_div">
              <div className="amt">₹3,096.00</div>
              <div className="amt_text">Estimated monthly cost</div>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <div className="amt_div">
              <div className="amt">5000</div>
              <div className="amt_text">Charges per month</div>
            </div>
            <div className="line"></div>
            <div className="amt_div">
              <div className="amt">₹5,760.00</div>
              <div className="amt_text">Estimated monthly cost</div>
            </div>
          </>
        );
      case 4:
        return (
          <>
            <div className="amt_div">
              <div className="amt">50,000</div>
              <div className="amt_text">Charges per month</div>
            </div>
            <div className="line"></div>
            <div className="amt_div">
              <div className="amt">₹50,400.00</div>
              <div className="amt_text">Estimated monthly cost</div>
            </div>
          </>
        );
      case 5:
        return (
          <>
            <div className="amt_div">
              <div className="amt">50,000 +</div>
              <div className="amt_text">Charges per month</div>
            </div>
            <div className="line"></div>
            <div className="amt_div">
              <div className="amt">₹60,000</div>
              <div className="amt_text">Estimated monthly cost</div>
            </div>
          </>
        );
      default:
        return (
          <>
            <div className="amt_div">
              <div className="amt">-</div>
              <div className="amt_text">Charges per month</div>
            </div>
            <div className="line"></div>
            <div className="amt_div">
              <div className="amt">-</div>
              <div className="amt_text">Estimated monthly cost</div>
            </div>
          </>
        );
    }
  };

  const renderEmployeeCount = () => {
    const ranges = [
      { label: "0-500", charge: "₹1.44/charge" },
      {
        label: "501-1000",
        charge: "₹1.296/charge",
        
      },
      { label: "1001-5000", charge: "₹1.152/charge" },
      { label: "5001-50,000", charge: "₹1.008/charge" },
      { label: "50,000+", charge: "₹1.44/charge" },
    ];
    // {fee: "₹1800 infrastructure fee"}

    return ranges.map((range, index) => (
      <div className="emp_count_pp" key={index}>
        <div className="emp_num">{range?.label}</div>
        <div className="emp_charge">{range?.charge}</div>
        {/* <div className="fee">{range?.fee}</div> */}
      </div>
    ));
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

          <div className="meditation_div">
            <div className="medi_heading">
              Harnessing the Power of Meditation and Fitness
            </div>
            <div className="medi_sub_heading">
              Our tailored programs empower organizations to enhance employee
              wellness, foster a positive work environment, and cultivate a
              healthy work-life balance.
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
            <CommonBtn
              btnType="solid"
              text="Explore More"
              isColor="#0d0d0d"
              btnBorder="1px solid #fff"
              padding="16px 28px"
              btnAction={btnAction}
            />
            <div className="medi_img_sec">
              <div className="medi_img">
                <img src={meditation} alt="meditation" />
              </div>
            </div>
            <div className="customer_div">
              <div className="cust_sec">
                <div className="cust_img">
                  <div className="cust_circle">
                    <img src={mail} alt="" />
                  </div>
                </div>
                <div className="cust_heading">24 x 7 Customer Support</div>
                <div className="cust_sub_heading">
                  Round-the-Clock Assistance for Exceptional Customer Care
                </div>{" "}
              </div>
              <div className="cust_sec">
                <div className="cust_img">
                  <div className="cust_circle">
                    <img src={zap} alt="" />
                  </div>
                </div>
                <div className="cust_heading">Dependent Accounts </div>
                <div className="cust_sub_heading">
                  We provide complimentary dependent accounts to prioritise the
                  well-being of your employees' families.
                </div>{" "}
              </div>
              <div className="cust_sec">
                <div className="cust_img">
                  <div className="cust_circle">
                    <img src={barChart} alt="" />
                  </div>
                </div>
                <div className="cust_heading">
                  Manage Your Team With Insights
                </div>
                <div className="cust_sub_heading">
                  Empower your organisation with actionable real time insights
                  on your employee’s well-being
                </div>{" "}
              </div>
            </div>
          </div>
          <div className="join_div">
            <div className="cust_img">
              <div className="cust_circle">
                <img src={zap} alt="" />
              </div>
            </div>
            <div className="join_heading">Join the movement</div>
            <div className="join_subheading">
              Everything you need to convert, engage, and retain more users.
            </div>
            <div className="count_sec">
              <div>
                <div className="join_num">100+</div>
                <div className="join_num_text">Companies</div>
              </div>
              <div>
                <div className="join_num">40K</div>
                <div className="join_num_text">Total Employee Count</div>
              </div>
              <div>
                <div className="join_num">50K</div>
                <div className="join_num_text">minutes of mindfulness </div>
              </div>
            </div>
          </div>
          <div className="journey_div">
            <div>
              <div className="jour_heading">
                Start your 30-day journey with us
              </div>
              <div className="jour_heading-mob">
                Start your free trial
              </div>
              <div className="jour_subheading">
                Join over 100+ organisations already empowering their teams with Nispand.
              </div>
            </div>
            <div className="btn-holder">
              <CommonBtn
                text="Get started"
                btnType="solid"
                isColor="#1C3879"
                btnAction={btnAction}
              />
            </div>
            <div className="btn-holderMob">
              <CommonBtnMobGS
                text="Get started"
                btnType="solid"
                isColor="#1C3879"
                padding="18px 15px"
                btnAction={btnAction}
              />
            </div>
          </div>
          <div className="pricing_div">
            <div className="price">PRICING</div>
            <div className="price_heading">Estimate your cost</div>
            <div className="price_subheading">
              These estimates are tentative to help you get an organisation
              level budget.
            </div>
            <div className="price_num_sec">
              <div className="price_amt">{renderCharges()}</div>
              <input
                type="range"
                min="0"
                max="5"
                step="1"
                value={selectedRange}
                onChange={handleRangeChange}
                className="progress_bar"
              ></input>
              {/* <datalist className="datalist" id="steplist">
                <option className="datalist-options" value="0" />
                <option className="datalist-options" value="1" />
                <option className="datalist-options" value="2" />
                <option className="datalist-options" value="3" />
                <option className="datalist-options" value="4" />
                <option className="datalist-options" value="5" />
              </datalist> */}

              <div className="employee_count_div">{renderEmployeeCount()}
              {/* <p>₹1800 infrastructure fee</p> */}
              </div>
              <p className="employee_count_div" style={{padding: "2px"}}>₹1800 infrastructure fee</p>
            </div>
            <div className="custom">
              Custom pricing is available for companies with large payments
              volume, high value transactions, or unique
              <br /> business models. Contact our <span>corporate team</span> to
              learn more.
            </div>
          </div>
          <div className="ask-ques">
            <div className="container">
              <img src={AvatarImage} alt="Avatar"></img>
              <div>
                <div className="heading">Still have questions?</div>
                <div className="sub-heading">
                  Can’t find the answer you’re looking for? Please email to our
                  support staff
                </div>
              </div>
              <button className="ques-btn" onClick={() => navigate("/contact")}>
                Get in touch
              </button>
            </div>
          </div>
          {/* <div className="foot_er">
            <FooterSection />
          </div> */}
        </section>
      </div>
    </>
  );
};

export default BusinessPage;
