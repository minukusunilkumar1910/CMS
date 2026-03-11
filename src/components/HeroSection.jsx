import "../styles/HeroSection.css";

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Every study material holds knowledge
          <br />
          <span>waiting for someone curious to explore it.</span>
        </h1>

        <p>
          Find the right PDFs and resources, organized for easier learning.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Explore Materials</button>
          <button className="secondary-btn">Upload PDFs</button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;