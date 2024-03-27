import React, { useEffect } from "react";
import HeroSection from "../../components/Hero-section";
import FeaturesSection from "../../components/Features-section";
import DestressSection from "../../components/Destresss-section";
import PricingSection from "../../components/Pricing-section";
import QuoteSection from "../../components/Quote-section";
import FAQSection from "../../components/FAQ-section";
import FooterSection from "../../components/Footer-section";
import "./styles.scss";
import { useLocation } from "react-router-dom";
import { scroller } from "react-scroll";

function Home() {

  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#pricing") {
      scroller.scrollTo("pricing", {
        smooth: true,
        duration: 500,
      });
    }
  }, [location.hash]);

  return (
    <div style={{overflow: 'hidden'}}>
      <HeroSection />
      <FeaturesSection />
      <DestressSection />
      <PricingSection />
      <QuoteSection />
      <FAQSection />
      {/* <FooterSection /> */}
    </div>
  );
}

export default Home;
