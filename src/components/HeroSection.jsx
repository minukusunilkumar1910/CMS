import "../styles/landing.css";

function HeroSection() {
  return (
    <div className="hero">
      <div className="hero-inner">
        <h1>
          Here, there's no such thing <br />
          <span>as a blank document.</span>
        </h1>

        <p>
          Discover, explore, and download academic materials
          across all branches in your college.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Explore Materials</button>
          <button className="secondary-btn">Upload PDFs</button>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;