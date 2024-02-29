import React, { Fragment, useEffect, useState } from "react";
import "./styles.scss";
import arrow from "../../../assets/Icons/plus-circle.svg";
import arrow1 from "../../../assets/Icons/minus-circle.svg";

const Accordian = ({ data, sliderVal = 0, setSliderVal }) => {
  const [openItem, setOpenItem] = useState(null);

  useEffect(() => {
    setOpenItem(sliderVal);
  }, [sliderVal]);

  const handleToggle = (itemId) => {
    setSliderVal && setSliderVal(itemId);
    setOpenItem((prevOpenItem) => (prevOpenItem === itemId ? null : itemId));
  };

  return (
    <div className="accordian_contanier">
      {data.map((item, idx) => {
        const isOpen = openItem === (item.id || item["_id"]);
        return (
          <Fragment key={idx}>
            <div
              style={typeof item.ans === "object" ? { width: "100%" } : {}}
              className="accordian_div"
            >
              <div className="ques">
                <div
                  className="accordian_ques"
                  onClick={() => handleToggle(item.id || item["_id"])}
                >
                  {item.ques || item.questions}
                </div>
                <span
                  className={
                    isOpen ? "acc_arrow open" : "acc_arrow"
                  }
                  onClick={() => handleToggle(item.id || item["_id"])}
                >
                  <img
                    src={isOpen ? arrow1 : arrow}
                    alt="arrow"
                  />
                </span>
              </div>
              {typeof item.ans !== "object" ? (
                <p
                  className="accordian_ans"
                  style={
                    isOpen ? { height: "auto" } : {}
                  }
                >
                  {item.ans || item.answer}
                </p>
              ) : (
                <div
                  className="accordian_ans"
                  style={
                    isOpen ? { height: "auto" } : {}
                  }
                >
                  {item.ans.map((points, i) => (
                    <div className="accordian_ul" key={i}>
                      {points.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {typeof item.ans !== "object" && <hr />}
          </Fragment>
        );
      })}
    </div>
  );
};

export default Accordian;
