import "./styles.scss";
import ChevronRight from "../../assets/Icons/chevronRight.svg";
import ChevronLeft from "../../assets/Icons/chevronLeft.svg";

const QuoteSection = () => {
  return (
    <div className="quote-sec">
      <img src={ChevronLeft} alt="Chevron Left" />
      <div className="content-container">
        <div className="para">
          We’ve been using Nispand to kick start every new project and can’t
          imagine working without it.
        </div>
        <div className="author">Bill Gates</div>
        <div className="founder">Founder, Microsoft</div>
      </div>
      <img src={ChevronRight} alt="Chevron Right" />
    </div>
  );
};
export default QuoteSection;
