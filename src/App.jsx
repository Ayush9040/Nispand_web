import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
// import Business from "./pages/Business";
import BusinessPage from "./pages/BusinessPage/Business";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/TermsOfService";
import Navbar from "./components/Navbar/index";
import { Footer } from "antd/es/layout/layout";
import FooterSection from "./components/Footer-section";
import Blog from './pages/Blog'
import DetailedBlogPage from './pages/DetailedBlogPage'
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/business" element={<BusinessPage />} />
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/item" element={<DetailedBlogPage />} />
      </Routes>
      <FooterSection />
    </Router>
  );
}
export default App;
