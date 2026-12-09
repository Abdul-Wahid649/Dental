
import { Routes, Route } from "react-router-dom";

// Existing components
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import WhyChoose from "./components/WhyChoose/WhyChoose";
import Doctors from "./components/Doctors/Doctors";
import Counter from "./components/Counter/Counter";
import Testimonials from "./components/Testimonials/Testimonials";
import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer";
import About from "./Pages/About/About";

// Home component: Home Page ke tamam sections ko combine karta hai.
function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChoose />
      <Doctors />
      <Counter />
      <Testimonials />
      <CTA />
    </>
  );
}

function App() {
  return (
    <>
      {/* Navbar har page par visible rahega */}
      <Navbar />

      {/* Routes different URLs ke according pages show karta hai */}
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* About Page */}
        <Route path="/about" element={<About />} />
      </Routes>

      {/* Footer har page par visible rahega */}
      <Footer />
    </>
  );
}

export default App;
