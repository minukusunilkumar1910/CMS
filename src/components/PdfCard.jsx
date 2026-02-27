import "../styles/landing.css";

function PdfCard({ title }) {
  return (
    <div className="pdf-card">
      <div className="pdf-thumbnail"></div>
      <h4>{title}</h4>
      <div className="card-footer">
        <span>⭐ 4.5</span>
        <button>View</button>
      </div>
    </div>
  );
}

export default PdfCard;