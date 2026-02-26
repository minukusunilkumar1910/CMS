import Navbar from "../components/Navbar";
import BranchCard from "../components/BranchCard";

function Landing() {
  const branches = ["CSC", "ECE", "EEE", "MECH", "CIVIL", "CSM","Cyber","CSD"];

  return (
    <>
      <Navbar />

      <div className="container" style={{ marginTop: "60px" }}>
        <div style={styles.hero}>
          <h1>College Document Management System</h1>
          <p>
            A centralized platform for accessing branch-wise study materials,
            notes, and academic PDFs.
          </p>
        </div>

        <p style={{ textAlign: "center", marginBottom: "40px", color: "#666" }}>
          Access branch-wise PDF documents easily
        </p>

        <div style={styles.grid}>
          {branches.map((branch) => (
            <BranchCard key={branch} name={branch} />
          ))}
        </div>
      </div>
    </>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    marginBottom: "60px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "25px",
  },
};

export default Landing;
