import "./styles.scss";
import Accordian from "../Modules/Accordian";
import AvatarImage from "../../assets/Icons/AvatarImage.svg";
import { useNavigate } from "react-router-dom";

const FAQSection = () => {
  const navigate = useNavigate();
  const faqData = [
    {
      id: 1,
      ques: "What is the Nispand app?",
      ans: [
        {
          text: "Nispand is an exclusive yoga and meditation app created by The Yoga Institute. Nispand signifies balance. “Ni” means to stop and “Spand” means vibrations (thoughts). Our mind is continuously generating thoughts which prevent us from attaining balance. Combining over 104 years of expertise in yogic science, we offer 1000+ meditations, yoga asanas, courses and live consultations to maintain a positive and tranquil mindset..",
        },
      ],
    },
    {
      id: 2,
      ques: "Can I use Nispand from the website?",
      ans: [
        {
          text: "We currently offer Nispand on app only. It is available on both iOS and Android. We recommend you use the app for a personalized experience wherever you are.",
        },
      ],
    },
    {
      id: 3,
      ques: "Who designs the courses and meditations of Nispand?",
      ans: [
        {
          text: "The Nispand app is created by the thought process and philosophy of our three pillars Shri Yogendra Ji, Pujya Maa Dr. Hansaaji and Shri Hrishi J Yogendra.",
        },
      ],
    },
    {
      id: 4,
      ques: "Will money be auto-debited from my account every month?",
      ans: [
        {
          text: "If you have paid annually, there is no auto-debit option monthly. If you are on a monthly plan, it will be set to auto-renew on the next billing date. You can cancel auto-renewal by going to Profile &gt; Subscription and Payments &gt; Cancel Subscription.",
        },
      ],
    },
    {
      id: 5,
      ques: "Can I get a refund for my subscription?",
      ans: [
        {
          text: "No, we are unable to refund your subscription amount. However, you can cancel your subscription before the next renewal. Peace-tip: Keep meditating for the remainder of your subscription :).",
        },
      ],
    },
    {
      id: 6,
      ques: "What is Nispand Business?",
      ans: [
        {
          text: "Nispand Business is an initiative of Nispand to promote wellness at the workplace.Using Nispand Business, the employer can purchase bundled and discounted Nispand memberships for their employees. The discount ranges from 10% for small teams (2-25 people) to exclusive discounts for larger teams.These corporate plans come with dependent accounts as well so that your entire family is looked after!",
        },
      ],
    },
  ];
  return (
    <div className="faq-sec">
      <div className="header">
        <div className="heading">Frequently Asked Questions</div>
        <div className="sub-heading">
          Everything you need to know about the product and billing.
        </div>
      </div>
      <div className="faq-item">
        <Accordian data={faqData} />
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
    </div>
  );
};
export default FAQSection;
