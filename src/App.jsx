import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
// import Business from "./pages/Business";
import BusinessPage from "./pages/BusinessPage/Business";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/TermsOfService";
import Navbar from "./components/Navbar/index";
import ContactUs from "./pages/ContactUs";
import FooterSection from "./components/Footer-section";
import Blog from './pages/Blog'
import DetailedBlogPage from './pages/DetailedBlogPage'

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
       <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/business" element={<BusinessPage />} />
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/*" element={<DetailedBlogPage />} />
        <Route path="/contact" element={<ContactUs />} />
        
      </Routes>
      <FooterSection />
    </Router>
  );
}
export default App;
