import TypingText from "./TypingText";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";
import { fadeInLeft, fadeInRight } from "../utils/animations";
import HeroScene from "../three/HeroScene";

function Hero() {
  return (
    <section id="home" className="hero">
      <motion.div
        className="hero-content"
        variants={fadeInLeft}
        initial="hidden"
        animate="visible"
      >
        <p className="hero-small-text">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Sagarika Kale</span>
        </h1>

        <h2 className="hero-role">
            <TypingText />
        </h2>

        <p className="hero-description">
          I build modern, responsive, and visually engaging web experiences.
          I enjoy creating portfolio websites, frontend interfaces, and practical
          software projects with clean design.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects <HiArrowRight className="btn-icon" />
          </a>

          <a href="/resume.pdf" className="secondary-btn" target="_blank" rel="noreferrer">
            Download Resume <FiDownload className="btn-icon" />
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/your-github" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/your-linkedin" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="mailto:yourmail@example.com">
            <FaEnvelope />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual hero-canvas-wrapper"
        variants={fadeInRight}
        initial="hidden"
        animate="visible"
      >
        <div className="canvas-glow canvas-glow-1"></div>
        <div className="canvas-glow canvas-glow-2"></div>

        <div className="hero-canvas-box">
          <HeroScene />
        </div>

        {/* <div className="floating-card card-top">
          <p>Experience</p>
          <h3>Frontend Projects</h3>
        </div>

        <div className="floating-card card-bottom">
          <p>Focus</p>
          <h3>React & UI Design</h3>
        </div> */}
      </motion.div>
    </section>
  );
}

export default Hero;