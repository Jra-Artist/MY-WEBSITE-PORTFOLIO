import './index.css';
import ICON from './assets/ICON.jpg';
import { Link } from 'react-scroll';
import { useState } from 'react';

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <nav className="navbar">
        <h1 className="logo">
          <img src={ICON} alt="Logo" className="logo-img" />
          <span>JRA</span>
        </h1>

        {/* Hamburger menu icon */}
        <div className={`hamburger ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation links */}
        <ul className={`nav-links ${isOpen ? 'show' : ''}`}>
          <li>
            <Link to="home" smooth={true} duration={500} onClick={() => setIsOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="about-section" smooth={true} duration={500} onClick={() => setIsOpen(false)}>
              About
            </Link>
          </li>
          <li>
            <Link to="projects-section" smooth={true} duration={500} onClick={() => setIsOpen(false)}>
              Projects
            </Link>
          </li>
          <li>
            <Link to="contact-section" smooth={true} duration={500} onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
