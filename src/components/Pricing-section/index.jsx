import "./styles.scss";
import CardIcon from "../../assets/Icons/CardIcon.svg";
import CheckIcon from "../../assets/Icons/CheckIcon.svg";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
// import { Helmet } from 'react-helmet';
const PricingSection = () => {
  const navigate = useNavigate();
  const pricingSectionRef = useRef(null);

  return (
    <div className="pricing-sec" id="pricing" ref={pricingSectionRef}>
      {/* <Helmet>
        <title>Start with 30 days free trial - Nispand: Wellness Superapp </title>
        <meta name="description" content="No Prior payment required. Free trial for 30 days Nispand Wellness Superapp. " />
      </Helmet> */}
      <div className="heading-sec">
        <div className="head">Pricing Plans</div>
        <div className="sub-head">Invest In Your Well-Being</div>
        <div className="para">
          Pricing That Fits Your Practice. Start with 30-Days Free Trial
        </div>
      </div>
      <div className="card-container">
        <div className="card">
          <div className="header">
            <img src={CardIcon} alt="Card Icon" />
            <div className="head">Free Trial</div>
            <div className="price">INR 0/mth</div>
            <div className="desc">(30days from free signup)</div>
          </div>
          <div className="card-content">
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Access all features for 30 days</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">View unlimited content for 30 days</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Join unlimited courses for 30 days</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">No commitment during free trial</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Easy subscription options post-trial</div>
            </div>
          </div>
          <div className="card-btn-container">
          <a href="https://business.nispand.com/auth/login" target="_blank">
          <button className="btn">30 Days Free Trial</button>
          </a>
          </div>
        </div>
        <div className="card">
          <div className="header">
            <img src={CardIcon} alt="Card Icon" />
            <div className="head">All-Access Pass</div>
            <div className="price">INR 75/mth</div>
            <div className="desc">(Billed annually)</div>
          </div>
          <div className="card-content">
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Access to entire range of features</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">View unlimited content</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">60-minute live yoga session every day</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Join unlimited courses</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">24x7 all round support via email</div>
            </div>
          </div>
          <div className="card-btn-container">
          <a href="https://business.nispand.com/auth/login" target="_blank">
          <button className="btn">Buy All-Access Pass</button>
          </a>
            
          </div>
        </div>
        <div className="card">
          <div className="header">
            <img src={CardIcon} alt="Card Icon" />
            <div className="head">Nispand Business</div>
            <div className="price">Get in touch</div>
            <div className="desc">(Billed annually)</div>
          </div>
          <div className="card-content">
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Upto 5 dependent account per user</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Analytics and insights dashboard</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Discounts on bulk users</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Unlimited access to entire content and featues</div>
            </div>
            <div className="content-item">
              <img src={CheckIcon} alt="Check Icon" />
              <div className="text">Access to 24x7 personalised support</div>
            </div>
          </div>
          <div className="card-btn-container">
            <button className="btn" onClick={() => navigate("/contact")}>
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PricingSection;
