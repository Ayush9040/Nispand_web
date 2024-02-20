import React from "react";
import HeroSection from "../../components/Hero-section";
import FeaturesSection from "../../components/Features-section";
import DestressSection from "../../components/Destresss-section";
import PricingSection from "../../components/Pricing-section";
import QuoteSection from "../../components/Quote-section";
import FAQSection from "../../components/FAQ-section";
import FooterSection from "../../components/Footer-section";
import "./styles.scss";

function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <DestressSection />
      <PricingSection />
      <QuoteSection />
      <FAQSection />
      {/* <FooterSection /> */}
    </>
  );
}

export default Home;
