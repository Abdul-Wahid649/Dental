import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="container footer-grid">

        <div>

          <h2>🦷 SmileCare</h2>

          <p>
            We provide high-quality dental care with modern technology
            and experienced professionals.
          </p>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
            <FaTwitter />
          </div>

        </div>

        <div>

          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>

        </div>

        <div>

          <h3>Services</h3>

          <ul>
            <li>Dental Cleaning</li>
            <li>Whitening</li>
            <li>Braces</li>
            <li>Implants</li>
          </ul>

        </div>

        <div>

          <h3>Contact</h3>

          <ul>
            <li><FaPhone /> +92 300 1234567</li>
            <li><FaEnvelope /> info@smilecare.com</li>
            <li><FaMapMarkerAlt /> Karachi, Pakistan</li>
          </ul>

        </div>

      </div>

      <div className="copyright">
        © 2026 SmileCare Dental Clinic. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;