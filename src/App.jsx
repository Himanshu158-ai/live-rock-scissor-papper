import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AboutMe from './pages/AboutMe';
import HandDetecting from './pages/HandDecting';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutMe />} /> */}
        <Route path="/" element={<HandDetecting />} />
      </Routes>
    </Router>
  );
};

export default App;