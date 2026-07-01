import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

function About() {
  return (
    <motion.section
      id="about"
      className="section dark-section about-section"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="about-container">
        
        {/* LEFT IMAGE */}
        <div className="about-image">
          <img
            src="/profile.jpeg"  // 👈 put your image in public folder
            alt="Sagarika"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-content">
          <h2>Know Me Better</h2>

          <p>
            I’m a passionate software developer with experience building modern
            web applications. I specialize in creating interactive experiences
            using React and other modern technologies.
          </p>

          <p>
            My journey started with building simple websites, and now I enjoy
            creating full-fledged applications with clean UI and performance in mind.
          </p>

          <p>
            When I'm not coding, I enjoy exploring new technologies, learning,
            and working on creative ideas.
          </p>

          {/* DETAILS */}
          <div className="about-details">
            <div>
              <span>Name:</span>
              <p>Sagarika Kale</p>
            </div>

            <div>
              <span>Email:</span>
              <p>sagarikakale@example.com</p>
            </div>

            <div>
              <span>Location:</span>
              <p>Ireland</p>
            </div>

            <div>
              <span>Availability:</span>
              <p>Open to opportunities</p>
            </div>
          </div>

          {/* BUTTON */}
          <a href="/resume.pdf" className="resume-btn" download>
            Download Resume
          </a>

        </div>
      </div>
    </motion.section>
  );
}

export default About;