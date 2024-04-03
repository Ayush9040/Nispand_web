import React, { Suspense, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Link, useLocation } from "react-router-dom";
import Home from "./Views/Home";
import About from "./Views/About";
// import Business from "./Views/Business";
import BusinessPage from "./Views/Business";
import PrivacyPolicy from "./Views/PrivacyPolicy";
import Terms from "./Views/TermsOfService";
import Navbar from "./components/Navbar/index";
import ContactUs from "./Views/ContactUs";
import FooterSection from "./components/Footer-section";
import Blog from './Views/Blog'
import DetailedBlogPage from './Views/DetailedBlogPage'
import { MainRoutes } from "./constants/routes";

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
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          {MainRoutes.map(({ Component, path }) => (
            <Route element={<Component />} path={path} key={path} />
          ))}

        </Routes>
      </Suspense>
      <FooterSection />
    </Router>
  );
}
export default App;
