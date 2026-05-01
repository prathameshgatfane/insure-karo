import { BrowserRouter, Routes, Route } from "react-router-dom";

// Common Components
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import GlobalBackground from "./components/common/GlobalBackground";

// Pages
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import InsurancePlans from "./pages/InsurancePlans";
import InsuranceAdvisors from "./pages/InsuranceAdvisors";
import Renew from "./pages/Renew";
import Support from "./pages/Support";

function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>

      {/* Global Background */}
{/* <GlobalBackground /> */}      
{/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/plans" element={<InsurancePlans />} />
          <Route path="/advisors" element={<InsuranceAdvisors />} />
          <Route path="/renew" element={<Renew />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;