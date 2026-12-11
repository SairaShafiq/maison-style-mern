import { Routes, Route } from "react-router-dom";
import Admin from "./pages/Admin";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";


function Home()  {
  return (
   <>
  <Navbar />
  <Hero />
  <Reveal><Services /></Reveal>
  <Reveal><Projects /></Reveal>
  <Reveal><About /></Reveal>
  <Reveal><Testimonials /></Reveal>
  <Reveal><Contact /></Reveal>
  <Footer />
</>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;