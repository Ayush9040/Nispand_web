import React, { useState } from 'react';
import './styles.scss'
import { Slider } from 'antd';

const marks = {
    0: {
        style: {
            display: 'none',
        },
        label: <strong>100°C</strong>,
    },
    20: {
        style: {
            display: 'none',
        },
        label: <strong>100°C</strong>,
    },
    40: {
        style: {
            display: 'none',
        },
        label: <strong>100°C</strong>,
    },
    60: {
        style: {
            display: 'none',
        },
        label: <strong>100°C</strong>,
    },
    80: {
        style: {
            display: 'none',
        },
        label: <strong>100°C</strong>,
    },
    100: {
        style: {
            display: 'none',
        },
        label: <strong>100°C</strong>,
    },
};

const Index = () => {

    const [selectedRange, setSelectedRange] = useState(20);

    const handleRangeChange = value => {
        setSelectedRange(value);
    };

    const renderCharges = () => {
        switch (selectedRange) {
            case 20:
                return (
                    <>
                        <div className="amt_div">
                            <div className="amt">500</div>
                            <div className="amt_text">Charges per month</div>
                        </div>
                        <div className="line"></div>
                        <div className="amt_div">
                            <div className="amt">₹720.00</div>
                            <div className="amt_text">Estimated monthly cost</div>
                        </div>
                    </>
                );
            case 40:
                return (
                    <>
                        <div className="amt_div">
                            <div className="amt">1000</div>
                            <div className="amt_text">Charges per month</div>
                        </div>
                        <div className="line"></div>
                        <div className="amt_div">
                            <div className="amt">₹3,096.00</div>
                            <div className="amt_text">Estimated monthly cost</div>
                        </div>
                    </>
                );
            case 60:
                return (
                    <>
                        <div className="amt_div">
                            <div className="amt">5000</div>
                            <div className="amt_text">Charges per month</div>
                        </div>
                        <div className="line"></div>
                        <div className="amt_div">
                            <div className="amt">₹5,760.00</div>
                            <div className="amt_text">Estimated monthly cost</div>
                        </div>
                    </>
                );
            case 80:
                return (
                    <>
                        <div className="amt_div">
                            <div className="amt">50,000</div>
                            <div className="amt_text">Charges per month</div>
                        </div>
                        <div className="line"></div>
                        <div className="amt_div">
                            <div className="amt">₹50,400.00</div>
                            <div className="amt_text">Estimated monthly cost</div>
                        </div>
                    </>
                );
            case 100:
                return (
                    <>
                        <div className="amt_div">
                            <div className="amt">50,000 +</div>
                            <div className="amt_text">Charges per month</div>
                        </div>
                        <div className="line"></div>
                        <div className="amt_div">
                            <div className="amt">₹60,000</div>
                            <div className="amt_text">Estimated monthly cost</div>
                        </div>
                    </>
                );
            default:
                return (
                    <>
                        <div className="amt_div">
                            <div className="amt">-</div>
                            <div className="amt_text">Charges per month</div>
                        </div>
                        <div className="line"></div>
                        <div className="amt_div">
                            <div className="amt">-</div>
                            <div className="amt_text">Estimated monthly cost</div>
                        </div>
                    </>
                );
        }
    };

    const renderEmployeeCount = () => {
        const ranges = [
            { label: "0-500", charge: "₹1.44/charge" },
            {
                label: "501-1000",
                charge: "₹1.296/charge",

            },
            { label: "1001-5000", charge: "₹1.152/charge" },
            { label: "5001-50,000", charge: "₹1.008/charge" },
            { label: "50,000+", charge: "₹1.44/charge" },
        ];
        return ranges.map((range, index) => (
            <div className="emp_count_pp" key={index}>
                <div className="emp_num">{range?.label}</div>
                <div className="emp_charge">{range?.charge}</div>
            </div>
        ));
    };

    return (
        <div className="pricing_div">
            <div className="price">PRICING</div>
            <div className="price_heading">Estimate your cost</div>
            <div className="price_subheading">
                These estimates are tentative to help you get an organisation
                level budget.
            </div>
            <div className="price_num_sec">
                <div className="price_amt">{renderCharges()}</div>
                <Slider marks={marks} step={null} defaultValue={20} tooltipVisible={false} onChange={handleRangeChange}/>
                <div className="employee_count_div">{renderEmployeeCount()}</div>
                <p className="employee_count_div" style={{ padding: "2px" }}>₹1800 infrastructure fee</p>
            </div>
            <div className="custom">
                Custom pricing is available for companies with large payments
                volume, high value transactions, or unique
                <br /> business models. Contact our <span>corporate team</span> to
                learn more.
            </div>
        </div>
    )
}

export default Index;
