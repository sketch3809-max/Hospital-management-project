import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import Footer from "../components/Footer";

import "../styles/landing.css";

function LandingPage() {
  return (
    <>

      <Navbar />

      <Hero />

      <ServiceCard />

      <Footer />

    </>
  );
}

export default LandingPage;