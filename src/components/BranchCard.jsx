import { useNavigate } from "react-router-dom";

function BranchCard({ name }) {
  const navigate = useNavigate();

  return (
   <div
  style={styles.card}
  onClick={() => navigate(`/branch/${name}`)}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow =
      "0 15px 30px rgba(0,0,0,0.1)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0px)";
    e.currentTarget.style.boxShadow =
      "0 8px 20px rgba(0,0,0,0.05)";
  }}
>
      <h3>{name}</h3>
    </div>
  );
}

const styles = {
  card: {
     background: "#ffffff",
    padding: "50px 20px",
    textAlign: "center",
    borderRadius: "14px",
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
    transition: "all 0.3s ease",
    border: "1px solid #eaeaea"
  }
};

export default BranchCard;