import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import PdfCard from "../components/PdfCard";
import Footer from "../components/footer";
import "../styles/landing.css";

function Landing() {

  const latestPdfs = [
    "Java Programming Notes",
    "DBMS Complete Guide",
    "Operating Systems PDF",
    "Digital Electronics",
  ];

  const topSearched = [
    "Data Structures",
    "Python Basics",
    "Computer Networks",
    "Machine Learning Intro",
  ];

  return (
    <>
      <Navbar />
      <HeroSection />

      {/* Latest PDFs */}
      <section className="section">
        <h2>Latest Uploads</h2>
        <div className="card-grid">
          {latestPdfs.map((pdf, index) => (
            <PdfCard key={index} title={pdf} />
          ))}
        </div>
      </section>

      {/* Top Searched PDFs */}
      <section className="section">
        <h2>Top Searched</h2>
        <div className="card-grid">
          {topSearched.map((pdf, index) => (
            <PdfCard key={index} title={pdf} />
          ))}
        </div>
        
      </section>

   <Footer/>
      
    </>
  );
}

export default Landing;