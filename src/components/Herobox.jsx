import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "../styles/herobox.css";

function Herobox() {
  const slides = [
    {
      img: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
      title: "Fuel your vision",
    },
    {
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
      title: "Build powerful ideas",
    },
    {
      img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
      title: "Present like a pro",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  // Auto slide every 4 sec
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-showcase">
      <div className="showcase-content">
        <h2>Good ideas don’t grow on trees.</h2>
        <p>
          Explore thousands of curated resources, presentations,
          and learning materials across every branch.
        </p>
      </div>

      <div className="showcase-slider">
        <button className="nav-btn left" onClick={prevSlide}>
          <FiChevronLeft />
        </button>

        <div className="slide">
          <img src={slides[current].img} alt="slide" />
          <div className="slide-overlay">
            <h3>{slides[current].title}</h3>
          </div>
        </div>

        <button className="nav-btn right" onClick={nextSlide}>
          <FiChevronRight />
        </button>
      </div>
    </section>
  );
}

export default Herobox;