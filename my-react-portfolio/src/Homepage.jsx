import ICON from './assets/ICON.jpg'
import './index.css';
function Homepage() {
  return (
    <>
      <section id="home" className="home-section">
        <img src={ICON} alt="Logo" className="home-logo" />
        <br />
        <h1 className="home-title">Welcome to My Portfolio</h1>
        <p className="home-text">
          Hi! I'm <span className="highlight">JRA</span> — a passionate artist and designer.
          Explore my projects, commissions, and creative journey below.
        </p>
        <a href="#projects-section" className="home-button">
          View My Work
        </a>
      </section>
    </>
  );
}

export default Homepage;
