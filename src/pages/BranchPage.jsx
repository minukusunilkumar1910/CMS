import Navbar from "../components/Navbar";
// import { useParams } from "react-router-dom";
// import { useState } from "react";
// import { FiSearch } from "react-icons/fi";
import "../styles/BranchPage.css";

function BranchPage() {
  // const { branchName } = useParams();
  // const [search, setSearch] = useState("");
  // const [selectedTag, setSelectedTag] = useState("");

  // const pdfs = [
  //   { id: 1, title: "Java Programming Notes", tags: ["Java", "OOPS"], rating: 4.5 },
  //   { id: 2, title: "Data Structures Guide", tags: ["DSA"], rating: 4.8 },
  //   { id: 3, title: "Operating Systems PDF", tags: ["OS"], rating: 4.2 },
  //   { id: 4, title: "DBMS Full Material", tags: ["DBMS"], rating: 4.7 },
  // ];

  // const tags = ["Java", "DSA", "DBMS", "OS"];

  // const filteredPDFs = pdfs.filter((pdf) => {
  //   return (
  //     pdf.title.toLowerCase().includes(search.toLowerCase()) &&
  //     (selectedTag === "" || pdf.tags.includes(selectedTag))
  //   );
  // });

  return (
    <>
      <Navbar />

      <div className="branch-wrapper">

        {/* HERO SECTION */}
        <div className="branch-hero">
          <h1>{branchName?.toUpperCase()} Study Materials</h1>
          <p>Browse and download curated academic PDFs for your branch.</p>

          <div className="branch-search">
            <FiSearch className="branch-search-icon" />
            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* FILTER BAR */}
        <div className="filter-bar">
          <button
            className={`tag-btn ${selectedTag === "" ? "active" : ""}`}
            onClick={() => setSelectedTag("")}
          >
            All
          </button>

          {tags.map((tag) => (
            <button
              key={tag}
              className={`tag-btn ${selectedTag === tag ? "active" : ""}`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* PDF GRID */}
        {/* PDF GRID */}
        <div className="pdf-grid">
          {filteredPDFs.length > 0 ? (
            filteredPDFs.map((pdf) => (
              <PdfCard key={pdf.id} pdf={pdf} />
            ))
          ) : (
            <div className="no-results">
              No documents found.
            </div>
          )}
        </div>

      </div>
    </>
  );
}

export default BranchPage;