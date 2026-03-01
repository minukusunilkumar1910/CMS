// import { useState } from "react";
import "../styles/footer.css";

// function Footer() {
//   const [language, setLanguage] = useState("English");

//   return (
//     <footer className="footer">
//       <div className="footer-top">
//         <div className="footer-links">
//           <p>About</p>
//           <p>Support</p>
//           <p>Terms</p>
//           <p>Privacy</p>
//           <p>Copyright</p>
//           <p>Your Privacy Choices</p>
//         </div>

//         {/* Language Dropdown */}
//        <select
//             className={`language-select ${language !== "English" ? "active" : ""}`}
//             value={language}
//             onChange={(e) => setLanguage(e.target.value)}
//             >
//           <option>English</option>
//           <option>Hindi</option>
//           <option>Tamil</option>
//           <option>Telugu</option>
//         </select>
//       </div>

//       <hr />

//       <p className="copyright">
//         © 2026 Slideshare from CMD
//       </p>
//     </footer>
//   );
// }

// export default Footer;

import { useState, useRef, useEffect } from "react";

function Footer() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("English");
  const dropdownRef = useRef(null);

  const languages = ["English", "Hindi", "Tamil", "Telugu"];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-top">

        <div className="footer-links">
          <span>About</span>
          <span>Support</span>
          <span>Terms</span>
          <span>Privacy</span>
          <span>Copyright</span>
        </div>

        <div className="dropdown" ref={dropdownRef}>
          <div
            className="dropdown-btn"
            onClick={() => setIsOpen(!isOpen)}
          >
            {language}
          </div>

          {isOpen && (
            <ul className="dropdown-menu">
              {languages.map((lang) => (
                <li
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    setIsOpen(false);
                  }}
                >
                  {lang}
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>

      <hr className="line"></hr>

      <div className="footer-bottom">
        © 2026 Slideshare from CMD
      </div>
    </footer>
  );
}

export default Footer;