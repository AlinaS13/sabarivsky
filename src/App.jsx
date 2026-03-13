import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";

import { Hero } from "./components/hero/Hero";
import { About } from "./components/about/About";
import { Services } from "./components/services/Services";
import { CarFromUSA } from "./components/carFromUSA/CarFromUSA";
import { Gallery } from "./components/gallery/Gallery";
import { Advantages } from "./components/advantages/Advantages";
import { Certificates } from "./components/certificates/Certificates";
import { Review } from "./components/review/Review";
import { Location } from "./components/location/Location";
import { Footer } from "./components/footer/Footer";
import { Header } from "./components/header/Header";
import { Partners } from "./components/Partners/Partners";
import { AnimatedBackground } from "./components/background/AnimatedBackground";

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      elements.forEach((element) => observer.unobserve(element));
      observer.disconnect();
    };
  }, []);

  return (
    <div className="page-shell">
      <AnimatedBackground />
      <BrowserRouter basename="/sabarivsky">
        <Header />
        <main className="page-content">
          <Hero />
          <About />
          <Services />
          <CarFromUSA />
          <Gallery />
          <Advantages />
          <Certificates />
          <Partners />
          <Review />
          <Location />
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
