import './styles.scss'
import FeatureIcon from '../../assets/Icons/FeatureIcon.svg'

const FeaturesSection = () => {
    return(
        <div className='features-sec'>
            <div className='content-container'>
                <div className='content'>
                    <div className='heading'>Features</div>
                    <div className='sub-head'>Unlock Yourself</div>
                    <div className='para'>Embrace the power of Nispand on your fingertips and embark on your journey of self-discovery today</div>
                </div>
                <div className='holistic-sec'>
                    <div></div>
                    <div className='holistic-right-sec'>
                     <img src={FeatureIcon} alt="Feature Icon" />
                     <div className='holistic-content'>
                        <div className='head'>Holistic Meditations for Inner Peace</div>
                        <div className='para'>
                        Immerse yourself in a collection of soothing guided meditations that cater to various aspects of your well-being.
                        <ul>
                        <li> Whether you seek stress relief, improved focus, or emotional healing, our expertly crafted meditations will guide you to a state of deep relaxation.</li>
                        <li>Connect with your inner self, tap into your intuition, and cultivate a peaceful mindset through our diverse range of meditation practices.</li>
                        </ul>
                        </div>
                     </div>

                    </div>
                </div>
            </div>
            {/* <div></div> */}
            <div></div>
            <div></div>
            <div></div>

        </div>

    );
};
export default FeaturesSection;