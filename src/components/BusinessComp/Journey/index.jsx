import React from 'react'
import CommonBtn from '../../CommonBtn'
import CommonBtnMobGS from '../../CommonBtnMobGS'
import './styles.scss'

const Index = () => {
    const btnAction = () => {
        window.location.href = "https://business.nispand.com/auth/login";
    };

    return (
        <div className="journey_div">
            <div>
                <div className="jour_heading">
                    Start your 30-day journey with us
                </div>
                <div className="jour_heading-mob">
                    Start your free trial
                </div>
                <div className="jour_subheading">
                    Join over 100+ organisations already empowering their teams with Nispand.
                </div>
            </div>
            <div className="btn-holder">
                <CommonBtn
                    text="Get started"
                    btnType="solid"
                    isColor="#1C3879"
                    btnAction={btnAction}
                />
            </div>
            <div className="btn-holderMob">
                <CommonBtnMobGS
                    text="Get started"
                    btnType="solid"
                    isColor="#1C3879"
                    padding="18px 15px"
                    btnAction={btnAction}
                />
            </div>
        </div>
    )
}

export default Index