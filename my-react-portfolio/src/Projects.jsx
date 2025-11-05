import './index.css';
import RIVAL from './assets/RIVAL.png';
import HOTEL from './assets/HOTEL.png';
import ARTWEB from './assets/ARTWEB.png';

function Projects() {
  return (
    <section id="projects-section" className="projects-section">
      <div className="projects-container">
        <h2 className="projects-title">My Projects</h2>
        <p className="projects-subtitle">
          Here are some of my recent works that showcase my creativity and skills.
        </p>

        <div className="projects-grid">
          {/* Project 1 */}
          <div className="project-card">
            <img src={HOTEL} alt="Stay Hotel Project" className="project-image" />
            <h3 className="project-name">Hotel Book Website</h3>
            <p className="project-description">
              “Stay Hotel” is a modern hotel-themed website I created using HTML, CSS, and JavaScript.
              It serves as a showcase of my front-end web development skills, featuring a clean layout,
              responsive design, and interactive elements such as a booking form and testimonial section.
              The site highlights my ability to combine appealing visuals with functional design, presenting
              a realistic hotel experience that demonstrates creativity and attention to detail.
            </p>
            <a
              href="https://jra-artist.github.io/STAY-HOTEL/"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <img src={RIVAL} alt="Story Kids Project" className="project-image" />
            <h3 className="project-name">Story Kids Webpage</h3>
            <p className="project-description">
              “JRA STORY” is a creative web showcase built using HTML, CSS, and JavaScript.
              It features an engaging storytelling page titled “The Monkey and the Wolf,”
              combined with intuitive navigation, clean layout, and visual emphasis on narrative.
              This project highlights my ability to design interactive front-end web experiences,
              transforming a simple story into a visually appealing and user-friendly digital presentation.
            </p>
            <a
              href="https://jra-artist.github.io/JRA-STORY/"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>
          </div>

                    {/* Project 3 */}
          <div className="project-card">
            <img src={ARTWEB} alt="Story Kids Project" className="project-image" />
            <h3 className="project-name">Art Portfolio</h3>
            <p className="project-description">
              JRA Art Portfolio is a digital art showcase by John Robert, 
              featuring high-quality character portraits, concept art, and 
              cover illustrations. The website highlights his creative style, 
              artistic skills, and commissioned works—offering a smooth, 
              gallery-like experience for visitors to explore his portfolio and 
              contact him for collaborations or commissions.
            </p>
            <a
              href="https://jra-artist.github.io/JRA-Artist/"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
