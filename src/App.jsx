import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import WhyChoose from "./components/WhyChoose/WhyChoose";
import Doctors from "./components/Doctors/Doctors";
import Counter from "./components/Counter/Counter";
import Testimonials from "./components/Testimonials/Testimonials";
import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyChoose />
      <Doctors />
      <Counter />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default App;