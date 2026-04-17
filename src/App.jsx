import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import AllProducts from "./components/AllProducts";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#fdfbf7] font-sans text-slate-800 scroll-smooth selection:bg-green-900 selection:text-white">
        <Navbar />

        {/* Everything inside Routes changes based on the URL */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<AllProducts />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
