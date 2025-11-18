import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from "./component/Hero";
import Footer from "./component/layout/Footer";
import Shop from "./shop/Shop";
import Brand from "./brand/Brand";
import Journal from "./journal/Journal";

const App = () => {
  return (
    <main className="relative w-full mx-auto">
      <Router>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/shop" element={<Shop />} />
          <Route path= "/brand" element={<Brand/>}/>
          <Route path= "/journal" element={<Journal/>} />
        </Routes>
        <Footer />
      </Router>
    </main>
  );
};

export default App;
