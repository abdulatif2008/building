import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Nav/Nav";
import Footer from "./Footer/Footer";
import Home from "./Components/Home/Home";
import About from "./Components/About_company/About_company";
import Projects from "./Components/Objects/Objects";
import News from "./Components/News/News";
import Contact from "./Components/Contact/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

function SimplePage({ title }) {
  return (
    <section className="min-h-[70vh] bg-[#f5f6f8] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#183153]">
          Sahifa
        </p>
        <h1 className="text-4xl font-bold text-[#111827]">{title}</h1>
      </div>
    </section>
  );
}

function AppContent() {
  return (
    <div className="min-h-screen bg-[#f5f6f8] text-[#111827]">
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About title="Kompaniya haqida" />} />
        <Route path="/projects" element={<Projects title="Obyektlar" />} />
        <Route path="/news" element={<News title="Yangiliklar" />} />
        <Route path="/contact" element={<Contact title="Aloqa" />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}