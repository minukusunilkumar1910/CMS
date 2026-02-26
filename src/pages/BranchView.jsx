import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState } from "react";

function BranchView() {
  const { branchName } = useParams();

  // Mock Data (Temporary until backend integration)
  const mockDocuments = [
    { id: 1, title: "Java Unit 1 Notes", subject: "Java", uploadedBy: "CR - CSE", rating: 4.5 },
    { id: 2, title: "DBMS Important Questions", subject: "DBMS", uploadedBy: "CR - CSE", rating: 4.8 },
    { id: 3, title: "Operating Systems Guide", subject: "OS", uploadedBy: "CR - CSE", rating: 4.2 },
    { id: 4, title: "Java Advanced Concepts", subject: "Java", uploadedBy: "CR - CSE", rating: 4.9 },
  ];

  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [sortBy, setSortBy] = useState("high");

  const filteredDocs = mockDocuments
    .filter((doc) => {
      return (
        doc.title.toLowerCase().includes(search.toLowerCase()) &&
        (subjectFilter === "" || doc.subject === subjectFilter)
      );
    })
    .sort((a, b) =>
      sortBy === "high" ? b.rating - a.rating : a.rating - b.rating
    );

  return (
    <>
      <Navbar />

      <div className="container" style={{ marginTop: "40px" }}>
        <h2 style={{ marginBottom: "25px" }}>
          {branchName} Document Dashboard
        </h2>

        {/* Search & Filter Controls */}
        <div style={styles.controls}>
          <input
            type="text"
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />

          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            style={styles.select}
          >
            <option value="">All Subjects</option>
            <option value="Java">Java</option>
            <option value="DBMS">DBMS</option>
            <option value="OS">OS</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={styles.select}
          >
            <option value="high">Sort by Highest Rating</option>
            <option value="low">Sort by Lowest Rating</option>
          </select>
        </div>

        {/* Document Grid */}
        <div style={styles.grid}>
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 15px 30px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0,0,0,0.05)";
              }}
            >
              <h3>{doc.title}</h3>

              <p style={styles.tag}>{doc.subject}</p>

              <p style={{ fontWeight: "bold", marginTop: "5px" }}>
                ⭐ {doc.rating}
              </p>

              <p style={{ color: "#777", fontSize: "14px" }}>
                Uploaded by: {doc.uploadedBy}
              </p>

              <button
                className="btn btn-primary"
                style={{ marginTop: "15px" }}
                onClick={() =>
                  alert("PDF download will start (Backend integration later)")
                }
              >
                Download PDF
              </button>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredDocs.length === 0 && (
          <p style={{ marginTop: "30px", color: "#999" }}>
            No documents found.
          </p>
        )}
      </div>
    </>
  );
}

const styles = {
  controls: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },
  searchInput: {
    padding: "10px",
    width: "280px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  select: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
    border: "1px solid #eee",
    transition: "all 0.3s ease",
  },
  tag: {
    background: "#e3f2fd",
    color: "#1e88e5",
    display: "inline-block",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    margin: "10px 0",
  },
};

export default BranchView;