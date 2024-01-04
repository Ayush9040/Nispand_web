import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";

// Import your page components
import Home from "./pages/Home";
import About from "./pages/About";
import Business from "./pages/Business";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/TermsOfService";
import Home from './pages/Home';
import About from './pages/About';
import Business from './pages/Business';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      {/* <div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/business">Business</Link>
            </li>
          </ul>
        </nav> */}

      {/* Replace 'Switch' with 'Routes' */}
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/business" element={<Business />} />
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
        {/* Replace 'Switch' with 'Routes' */}
        {/* <Navbar />
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/business" element={<Business />} />
          <Route path="/" element={<Home />} />
        </Routes> */}
      {/* </div> */}
    </Router>
  );
}

export default App;
