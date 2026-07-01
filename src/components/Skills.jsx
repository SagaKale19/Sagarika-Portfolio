import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";
import {
  FaNodeJs,
  FaReact,
  FaAngular,
  FaPython,
  FaGitAlt,
  FaDocker,
  FaAws,
  FaHtml5,
  FaTerminal,
  FaJs,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiNextdotjs,
  SiExpress,
  SiDjango,
} from "react-icons/si";

function Skills() {
  const skillsData = [
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "React", icon: <FaReact /> },
    { name: "Angular", icon: <FaAngular /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "Python", icon: <FaPython /> },
    { name: "Django", icon: <SiDjango /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "Express.js", icon: <SiExpress /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "Git", icon: <FaGitAlt /> },
    { name: "Docker", icon: <FaDocker /> },
    { name: "AWS", icon: <FaAws /> },
    { name: "HTML", icon: <FaHtml5 /> },
    { name: "CSS", icon: <FaCss3Alt /> },
    { name: "Terminal", icon: <FaTerminal /> },
  ];

  return (
    <motion.section
      id="skills"
      className="section dark-section skills-section"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="skills-heading-wrap">
        <h2 className="skills-main-heading">Stuff I Excel At</h2>
        <div className="skills-heading-line"></div>
      </div>

      <div className="skills-grid-custom">
        {skillsData.map((skill, index) => (
          <div className="skill-box-item" key={index}>
            <div className="skill-icon-box">
              <div className="skill-icon-inner">{skill.icon}</div>
            </div>
            <p className="skill-label">{skill.name}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default Skills;