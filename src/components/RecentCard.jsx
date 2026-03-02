import { useState } from "react";
import { FiBookmark } from "react-icons/fi";
import "../styles/recentCard.css";

function RecentCard({ pdf }) {
  const [saved, setSaved] = useState(false);

  const isNew = () => {
    const today = new Date().toISOString().split("T")[0];
    return pdf.uploadedAt === today;
  };

  return (
    <div className="recent-card">
      <div className="recent-thumbnail">
        <img src={pdf.image} alt={pdf.title} />

        <span className="badge-type">PPTX</span>

        {isNew() && <span className="badge-new">NEW</span>}
      </div>

      <div className="recent-content">
        <h3>{pdf.title}</h3>
        <p className="author">by {pdf.author}</p>

        <div className="recent-footer">
          <span>
            {pdf.slides} slides • {pdf.views} views
          </span>

          <button
            className={`bookmark ${saved ? "active" : ""}`}
            onClick={() => setSaved(!saved)}
          >
            <FiBookmark />
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecentCard;