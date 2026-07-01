import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";
import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";
import finpilotImg from "../assets/finpilot.png";
import ppeImg from "../assets/ppe-detection.jpg";
// import codeEditorImg from "../assets/code-editor.png";

function Projects() {
  const projectData = [
    {
      title: "FinPilot – Personal Finance Management Platform",
      image: finpilotImg,
      description:
        "Developed a full-stack personal finance management application using FastAPI (REST APIs) and React + TypeScript frontend with JWT-based authentication. Designed and implemented a PostgreSQL database using SQLAlchemy ORM and Alembic migrations to manage users and financial transactions. Built secure CRUD operations for income and expense tracking, dashboard analytics, transaction filtering, search, and category-wise spending summaries. Developed a responsive user interface with Tailwind CSS, integrated frontend with backend APIs, and managed the project using Git and GitHub.",
      tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "JWT", "React", "TypeScript", "Tailwind CSS", "Git", "GitHub"],
      github: "https://github.com/SagaKale19/FinPilot",
      // live: "#",
    },
    {
  title: "PPE Detection System using YOLOv8",
  description:
    "Built a real-time Personal Protective Equipment (PPE) detection system using YOLOv8 to identify helmets, safety vests, and face masks from construction site images and videos. Trained and optimized the model on a custom dataset with data augmentation and hyperparameter tuning, achieving high detection accuracy evaluated using Precision, Recall, and mAP metrics.",
  tech: [
    "Python",
    "YOLOv8",
    "OpenCV",
    "PyTorch",
    "Deep Learning",
    "Computer Vision"
  ],
  github: "https://github.com/SagaKale19/PPE-Detection-Yolo/tree/main",
  live: "",
  image: ppeImg,
},
    {
      title: "Code Editor Project",
      description:
        "Developed a browser-based code editor for practicing HTML, CSS, and JavaScript in a simple interactive environment.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/your-github/code-editor",
      live: "#",
    },
  ];

  return (
    <motion.section
      id="projects"
      className="section dark-section"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="section-heading">
        <p className="section-tag">PROJECTS</p>
        <h2>Featured Work</h2>
      </div>

      <div className="project-grid">
        {projectData.map((project, index) => (
          <div className="project-card premium-card" key={index}>
            <div className="project-image">
  <img src={project.image} alt={project.title} />
</div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech-list">
                {project.tech.map((item, i) => (
                  <span className="tech-badge" key={i}>
                    {item}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <FaGithub /> Code
                </a>
                <a href={project.live} target="_blank" rel="noreferrer">
                  <HiOutlineExternalLink /> Live
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;