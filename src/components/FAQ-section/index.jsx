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
          text: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        },
      ],
    },
    {
      id: 2,
      ques: "Can I use Nispand from the website?",
      ans: [
        {
          text: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        },
      ],
    },
    {
      id: 3,
      ques: "Who designs the courses and meditations of Nispand?",
      ans: [
        {
          text: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        },
      ],
    },
    {
      id: 4,
      ques: "Will money be auto-debited from my account every month?",
      ans: [
        {
          text: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        },
      ],
    },
    {
      id: 5,
      ques: "Can I get a refund for my subscription?",
      ans: [
        {
          text: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        },
      ],
    },
    {
      id: 6,
      ques: "What is Nispand Business?",
      ans: [
        {
          text: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        },
      ],
    },
  ];
  return (
    <div className="faq-sec">
      <div className="header">
        <div className="heading">Frequently asked questions</div>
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
