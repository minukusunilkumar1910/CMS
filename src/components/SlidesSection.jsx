import { useRef, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import RecentCard from "./RecentCard";
import recentPdfs from "../data/recentData";
import "../styles/slidesSection.css";

function SlideSection() {
  const scrollRef = useRef();

  const scroll = (direction) => {
    scrollRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const auto = setInterval(() => {
      scroll("right");
    }, 5000);
    return () => clearInterval(auto);
  }, []);

  return (
    <section className="recent-section">
      <div className="recent-header">
        <h2>Recently Added</h2>
        <div>
          <button onClick={() => scroll("left")}>
            <FiChevronLeft />
          </button>
          <button onClick={() => scroll("right")}>
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="recent-container" ref={scrollRef}>
        {recentPdfs.map((pdf) => (
          <RecentCard key={pdf.id} pdf={pdf} />
        ))}
      </div>
    </section>
  );
}

export default SlideSection;