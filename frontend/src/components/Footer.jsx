
import { GraduationCap, Mail, Heart } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-icon">
              <GraduationCap size={24} />
            </span>
            <span>Campus<span className="brand-highlight">Connect</span></span>
          </Link>
          <p>
            Connecting students, seniors and alumni through one campus
            ecosystem.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <Link to="/placements">Placements</Link>
          <Link to="/teams">Team Finder</Link>
          <Link to="/learning">Learning Circles</Link>
          <Link to="/events">Campus Events</Link>
        </div>

        <div className="footer-column">
          <h4>Get in touch</h4>
          <a href="mailto:campusconnect@example.com">
            <Mail size={16} /> Contact Us
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Campus Connect. All rights reserved.</span>
        <span>Made for campus communities <Heart size={14} /></span>
      </div>
    </footer>
  );
}

export default Footer;
