import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

function Contact() {
  return (
    <motion.section
      id="contact"
      className="section dark-section"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="section-heading">
        <p className="section-tag">CONTACT</p>
        <h2>Let's Connect</h2>
      </div>

      <div className="contact-box">
        <p>Email: sagarikakale@example.com</p>
        <p>LinkedIn: linkedin.com/in/your-link</p>
        <p>GitHub: github.com/your-github</p>
      </div>
    </motion.section>
  );
}

export default Contact;