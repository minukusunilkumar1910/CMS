import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <h2>PDFVault</h2>
          <p>
            Discover, share and explore thousands of presentations
            and academic resources across all branches.
          </p>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/upload">Upload</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        {/* Branches */}
        <div className="footer-links">
          <h4>Branches</h4>
          <NavLink to="/branch/computer-science">Computer Science</NavLink>
          <NavLink to="/branch/mechanical">Mechanical</NavLink>
          <NavLink to="/branch/electrical">Electrical</NavLink>
          <NavLink to="/branch/civil">Civil</NavLink>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h4>Subscribe</h4>
          <p>Get updates on latest uploads.</p>

          <div className="newsletter-input">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} PDFVault. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer; 