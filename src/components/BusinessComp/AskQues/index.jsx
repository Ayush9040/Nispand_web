import React from 'react'
import './styles.scss'
import { useNavigate } from 'react-router-dom';
import AvatarImage from "../../../assets/Icons/AvatarImage.svg";

const Index = () => {
    const navigate = useNavigate();
  return (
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
  )
}

export default Index