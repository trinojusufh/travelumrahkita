import Navbar from "../components/Navbar.js";
import Hero from "../components/Hero.js";
import About from "../components/About.js";
import Packages from "../components/Packages";
import WhyUs from "../components/WhyUs.js";
import Testimonials from "../components/Testimonials.js";
import Gallery from "../components/Gallery.js";
import FAQ from "../components/FAQ.js";
import Facilities from "../components/Fasilitas.js";
import Footer from "../components/Footer.js";
import GlobalCTA from "../components/GlobalCTA.js";
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Packages />
      <Facilities />
      <WhyUs />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Footer />
      <GlobalCTA />
    </>
  );
}