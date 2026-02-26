import Navbar from "../components/Navbar";
import BranchCard from "../components/BranchCard";
import { useEffect, useState } from "react";

function Landing() {
  const [branches, setBranches] = useState([]);

  // Temporary mock fetch (Later replace with API call)
  useEffect(() => {
    // Simulating backend response
    const fetchedBranches = [
      "CSC",
      "ECE",
      "EEE",
      "MECH",
      "CIVIL",
      "CSM",
      "Cyber",
      "CSD"
    ];

    setBranches(fetchedBranches);
  }, []);

  return (
    <>
      <Navbar />

      <div className="container" style={{ marginTop: "60px" }}>
        <div style={styles.hero}>
          <h1>College Document Management System</h1>
          <p>
            A centralized platform for accessing branch-wise study materials,
            notes, and academic PDFs uploaded by Class Representatives.
          </p>
        </div>

        <p style={{ textAlign: "center", marginBottom: "40px", color: "#666" }}>
          Select your branch to access available study materials
        </p>

        <div style={styles.grid}>
          {branches.map((branch) => (
            <BranchCard key={branch} name={branch} />
          ))}
        </div>

        {branches.length === 0 && (
          <p style={{ textAlign: "center", marginTop: "30px", color: "#999" }}>
            No branches available yet.
          </p>
        )}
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