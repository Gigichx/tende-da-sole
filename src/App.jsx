import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ServicesStrip from "./components/ServicesStrip.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import ProcessSection from "./components/ProcessSection.jsx";
import GallerySection from "./components/GallerySection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import FAQSection from "./components/FAQSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <a className="skip" href="#main">
        Vai al contenuto
      </a>
      <p className="draftbar">
        <strong>Bozza interna</strong> · testi, foto e dati sono segnaposto da confermare con il
        cliente
      </p>
      <Header />
      <main id="main">
        <Hero />
        <ServicesStrip />
        <ServicesSection />
        <ProcessSection />
        <GallerySection />
        <AboutSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
