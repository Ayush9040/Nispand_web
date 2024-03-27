import React from 'react';
import CommonBtn from '../../CommonBtn';
import playBtn from '../../../assets/Icons/play-circle.svg'
import meditation from "../../../assets/Images/nisBusi.png";
import zap from "../../../assets/Icons/zap.svg";
import mail from "../../../assets/Icons/mail.svg";
import barChart from "../../../assets/Icons/bar-chart-2.svg";
import './styles.scss';

const Index = () => {

    const btnAction = () => {
        window.location.href = "https://business.nispand.com/auth/login";
      };


    return (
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
                    btnType="solid"
                    text="Get Started Now"
                    isColor="#0d0d0d"
                    btnBorder="1px solid #fff"
                    padding="16px 28px"
                    btnAction={btnAction}
                />
            </div>
            <div className="busi_btn_div-mob">
            <CommonBtn
                btnType="solid"
                text="Explore More"
                isColor="#0d0d0d"
                btnBorder="1px solid #fff"
                padding="16px 28px"
                btnAction={btnAction}
            />
            </div>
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
    )
}

export default Index