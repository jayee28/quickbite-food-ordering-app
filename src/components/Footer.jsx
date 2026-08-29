import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>
            Quick<span>Bite</span>
          </h2>

          <p>
            Fresh food from your favourite restaurants,
            delivered quickly to your doorstep.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/about">About Us</Link>
            </li>

            <li>
              <Link to="/contact">Contact Us</Link>
            </li>

            <li>
              <Link to="/cart">Cart</Link>
            </li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Support</h3>

          <ul>
            <li>
              <a href="#help">Help Center</a>
            </li>

            <li>
              <a href="#terms">Terms & Conditions</a>
            </li>

            <li>
              <a href="#privacy">Privacy Policy</a>
            </li>

            <li>
              <a href="#refund">Refund Policy</a>
            </li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>📍 Kolkata, West Bengal</p>
          <p>📧 support@quickbite.com</p>
          <p>📞 +91 98765 43210</p>

          <div className="social-links">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} QuickBite. All rights reserved.
        </p>

        <p>
          Built with <span>♥</span> using React
        </p>
      </div>
    </footer>
  );
};

export default Footer;