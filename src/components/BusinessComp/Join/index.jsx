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
            Empower your workforce with Nispand Wellness SuperApp.
            </div>
            <div className="count_sec">
                <div>
                    <div className="join_num">100+</div>
                    <div className="join_num_text">Companies</div>
                </div>
                <div>
                    <div className="join_num">10K+</div>
                    <div className="join_num_text">Total Employee Benefitted</div>
                </div>
                <div>
                    <div className="join_num">2500 hrs/day</div>
                    <div className="join_num_text">Hours Practiced</div>
                </div>
            </div>
        </div>
    )
}

export default Index