import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Footer from "../components/footer";
import Herobox from "../components/Herobox";
import SlidesSection from "../components/SlidesSection";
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
      <Herobox />
      {/* Latest PDFs */}
      <SlidesSection
        title="Latest Uploads"
        subtitle="Fresh presentations added recently"
        data={latestPdfs}
      />

      <SlidesSection
        title="Top Searched"
        subtitle="Most viewed & trending presentations"
        data={topSearched}
      />

      <Footer />
    </>
  );
}

export default Landing;
