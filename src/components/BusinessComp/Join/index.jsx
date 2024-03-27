import React from 'react';
import './styles.scss';
import zap from "../../../assets/Icons/zap.svg";

const Index = () => {
    return (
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
    )
}

export default Index