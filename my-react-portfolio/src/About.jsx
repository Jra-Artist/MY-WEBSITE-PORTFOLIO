import './index.css';
import SELF from './assets/SELF.png';
 function About() {
  return (
    <>
<section id="about-section" className="about-section">
    
  <img src={SELF} alt="Profile" className="myPhoto" />
  <div className="about-container">
    <h2 className="about-title">About Me</h2>
    <p className="about-description">
      Hello! I'm John Robert Arevalo, a passionate artist and developer with a love for creating beautiful and functional digital experiences. With a background in both art and technology, I enjoy blending creativity with technical skills to bring ideas to life.
    </p>
    <p className="about-description">
      When I'm not coding, you can find me sketching, painting, or exploring new art techniques. I'm always eager to learn and take on new challenges, whether it's mastering a new programming language or experimenting with different art styles.
    </p>
  </div>


</section>


    <section className="skills-section">
        <div className="skills-container">
            <h2 className="skills-title">Skills & Technologies</h2>
            <ul className="skills-list">
                <li className="skill-item">Animation</li>
                <li className="skill-item">Character Design</li>
                <li className="skill-item">Digital Painting</li>
                <li className="skill-item">UI/UX Design</li>
                <li className="skill-item">Web Development</li>
                <li className="skill-item">Responsive Design</li>
                <li className="skill-item">React.js</li>
                <li className="skill-item">TailwindCSS</li>
                <li className="skill-item">shadcn/UI</li>
                <li className="skill-item">JavaScript (ES6+)</li>
                <li className="skill-item">HTML5 & CSS</li>
                <li className="skill-item">Krita</li>
                <li className="skill-item">Adobe Photoshop</li>
            </ul>
        </div>
    </section>

    </>
  );
}
export default About;