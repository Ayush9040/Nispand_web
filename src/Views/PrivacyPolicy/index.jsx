import "./styles.scss";
// import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState } from "react";
import { Helmet } from 'react-helmet';
const PrivacyPolicy = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const handleItemClick = (item) => {
    setSelectedItem(item);
    console.log(item);
    scrollToItem(item);
  };
  const scrollToItem = (item) => {
    const element = document.getElementById(item);
    if (element) {
      const rect = element.getBoundingClientRect();
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const targetY =
        rect.top + scrollTop - window.innerHeight / 2 + rect.height / 2;

      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };
  return (
    <div className="policy-section">
      {/* <Helmet>
        <title>Privacy Policy - Nispand Wellness Superapp</title>
        <meta name="description" content="Privacy Policy - Nispand Wellness Superapp" />
      </Helmet> */}
      <div className="left-sec">
        <div className="head">Privacy Policy</div>
        {[
          "Collection of information",
          "Use of information",
          "Your choices",
          
        ].map((item, index) => (
          <div
            key={index}
            className={`span-content ${
              selectedItem === item ? "selected" : ""
            }`}
            onClick={() => handleItemClick(item)}
          >
            {item}
          </div>
        ))}
       
        
      </div>
      <div className="right-sec">
        <div className="head">Privacy Policy</div>
        <div className="text">
          This Privacy Policy explains how Nispand collects, uses, and discloses
          information about you when you access or use our websites, mobile
          application, and other online products and services and when you
          contact our customer service team, engage with us on social media, or
          otherwise interact with us. This policy does not apply to information
          we process on behalf of our enterprise business customers.
        </div>
        <div className="text">
          We may change this Privacy Policy from time to time. If we make
          changes, we will notify you by revising the date at the top of the
          policy and, in some cases, we may provide you with additional notice
          (such as adding a statement to our website homepage or sending you a
          notification). We encourage you to review the Privacy Policy whenever
          you access the Services or otherwise interact with us to stay informed
          about our information practices and the choices available to you.
        </div>
        <div className="text">
          <h2 id = "Collection of information">Collection of information</h2>
          <h3>Information You Provide to Us</h3>
          We collect information when you register for an account, participate
          in interactive features (like by submitting a meditation rating), fill
          out a form or a survey, participate in a contest or promotion, make a
          purchase, communicate with us via social media sites, request customer
          support, or otherwise communicate with us. The information you may
          provide includes your name, email, password, goals, previous
          meditation experience, street address, payment method information,
          feedback and survey responses, and other information about you
          included within your messages to us. Some users also provide
          health-related information in connection with providing feedback or
          other messages to us, and we process that information consistent with
          the purpose for which it was provided.
        </div>
        <div className="text">
          Other Information About Your Use of the Services.
        </div>
        <div className="text">
          When you use our Services, we collect the following information about
          you:{" "}
        </div>
        <div className="text">
          <ul>
            <li>
              Usage Information: Whenever you use our Services, we collect usage
              information, such as the sessions you use, what screens or
              features you access, and other similar types of usage information.
            </li>
            <li>
              Transactional Information: When you make a purchase or return, we
              collect information about the transaction, such as product
              description, price, subscription or free trial expiration date,
              and time and date of the transaction.
            </li>
            <li>
              Log Information: We collect standard log files when you use our
              Services, which include the type of web browser you use, app
              version, access times and dates, pages viewed, your IP address,
              and the page you visited before navigating to our websites.
            </li>
            <li>
              Device Information: We collect information only about the
              operating system of the mobile device you use to access our
              Services.
            </li>
            <li>
              Information we Generate: We generate some information about you
              based on other information we have collected. For example, like
              most platforms, we use your IP address to derive the approximate
              location of your device.
            </li>
          </ul>
        </div>
        <div className="text">
          <h2 id = "Use of information"> Use of Information </h2>
          <h3> We use the information we collect to</h3>
        </div>
        <div className="text">
          <ul>
            <li>
              Provide, maintain and improve our Services, including debugging to
              identify and repair errors, and develop new products and service;
            </li>
            <li>Process transactions and fulfill orders</li>
            <li>
              Send you transactional or relationship messages, such as receipts,
              account notifications, customer service responses, and other
              administrative messages;
            </li>
            <li>
              Communicate with you about products, services, and events offered
              by Nispand and others, request feedback, and send news, gifts or
              other information we think will be of interest to you;
            </li>
            <li>
              Monitor and analyze trends, usage, and activities in connection
              with our Services;
            </li>
            <li>
              Detect, investigate and prevent fraudulent transactions and other
              illegal activities and protect the rights and property of Nispand
              and others, including to enforce our agreements and policies. If
              you feel your transaction was declined in error, please contact us
              for assistance;
            </li>
            <li>
              Comply with the law, such as by processing transactional records
              for tax filings and other compliance activities;
            </li>
            <li>
              Personalize your online experience and the advertisements you see
              on other platforms based on your preferences, interests, and
              browsing behavior; and
            </li>
            <li>
              Facilitate contests, sweepstakes, and promotions and process and
              deliver entries and rewards.
            </li>
          </ul>
        </div>
        <div className="text">
          <h3>Sharing of Information</h3>
        </div>
        <div className="text">
          We share information about you as follows and as otherwise described
          in this Privacy Policy:
        </div>
        <div className="text">
          <ul>
            <li>
              We are an NGO and would like to transition from a business account
              (Basic Starter Plan) to an NGO account. Our partners include email
              service providers, payment processors, fraud prevention vendors,
              and other service providers who assist us in delivering our
              services effectively.
            </li>
            <li>
              In response to a request for information if we believe disclosure
              is in accordance with, or required by, any applicable law or legal
              process, including court order, subpoena, or other lawful requests
              by public authorities to meet national security or law enforcement
              requirements.
            </li>
            <li>
              If we believe your actions are inconsistent with our user
              agreements or policies, if we believe you have violated the law,
              or to protect the rights, property, and safety of Nispand or
              others;
            </li>
            <li>
              In connection with, or during negotiations of, any merger, sale of
              company assets, financing or acquisition of all or a portion of
              our business by another company;
            </li>
            <li>
              Between and among Nispand and our current and future parents,
              affiliates, subsidiaries, and other companies under common control
              and ownership; and
            </li>
            <li>
              With your consent or at your direction. For instance, you may
              choose to share actions you take on our Services with third-party
              social media services via the integrated tools we provide via our
              Services.
            </li>
          </ul>
        </div>
        <div className="text">
          <h2 id = "Your choices">Your Choices</h2>
        </div>
        <div className="text">
          <h3>Account Information</h3>
          You may update certain account information you provide to us (such as
          your password, name and email address) by logging into your account,
          but note that we retain certain information when required or permitted
          by law. We also retain cached or archived copies of information about
          you for a certain period of time.
        </div>
        <div className="text">
          <h3>Promotional Communications</h3>
          You may opt out of receiving promotional emails from Nispand by
          following the instructions in those emails or by logging into your
          account. If you opt out, we may still send you non-promotional emails,
          such as those about your account or our ongoing business relations.
        </div>
        <div className="text">
          <h3>Data Retention and Destruction Policy</h3>
          <ul>
            <li>
              Data will be retained for 90 days after a subscriber is no longer
              subscribing to the App.
            </li>
            <li>
              If the subscriber wishes to have his data deleted permanently
              he/she may send an email to support@nispand.com with a request to
              delete the data. Nispand Pvt Ltd shall delete the data &amp; send
              an email to the subscriber confirming the same.
            </li>
          </ul>
        </div>
        <div className="text">
          <h3>Mobile Push Notifications/Alerts</h3>
          With your consent, we send promotional and other push notifications to
          your mobile device. You can deactivate these messages at any time by
          changing the notification settings on your mobile device.
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;




