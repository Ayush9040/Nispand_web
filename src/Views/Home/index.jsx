import React, { useEffect } from "react";
import HeroSection from "../../components/Hero-section";
import FeaturesSection from "../../components/Features-section";
import DestressSection from "../../components/Destresss-section";
import PricingSection from "../../components/Pricing-section";
import QuoteSection from "../../components/Quote-section";
import FAQSection from "../../components/FAQ-section";
import "./styles.scss";
import { useLocation } from "react-router-dom";
import { scroller } from "react-scroll";
import { Helmet } from 'react-helmet';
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
    <div style={{ overflow: 'hidden' }}>
      {/* <Helmet>
        <title>Nispand: Wellness Superapp</title>
        <meta name="description" content="A wellness super-app with 1000+ mediation clips and Asana practice videos. It is scientifically curated to help you take charge of your overall health." />
      </Helmet> */}
      <HeroSection />
      <FeaturesSection />
      <DestressSection />
      <PricingSection />
      <QuoteSection />
      <FAQSection />
    </div>
  );
}

export default Home;
