import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Galeri from "./pages/Gallery.jsx";
import Lokasi from "./pages/lokasi.jsx";
import Menu from "./pages/Menu.jsx";
import About from "./pages/About.jsx";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Header / Navbar */}
        <Header />

        {/* Halaman */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/lokasi" element={<Lokasi />} />
            <Route path="/gallery" element={<Galeri />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}
