import React from "react";
import profile from "./assets/profile.jpg";

export default function App() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce application with authentication, payments, and admin dashboard.",
      tech: "React, Node.js, MongoDB",
    },
    {
      title: "Weather App",
      description:
        "Real-time weather forecast app using API integration and responsive UI.",
      tech: "React, API, CSS",
    },
    {
      title: "Task Manager",
      description:
        "CRUD-based productivity app with local storage and clean UX design.",
      tech: "React, JavaScript",
    },
  ];

  const skills = [
    "HTML",
    "CSS",
    "Python",
    "PHP",
    "MS Office",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB",
    "Git",
    "Computer Hardware",
    "Photoshop",
  ];

  return (
    <div style={styles.container}>
      {/* NAVBAR */}
      <nav style={styles.nav}>
        <h2 style={{ color: "#00df9a" }}>farsana</h2>
        <div>
          <a href="#about" style={styles.navLink}>About</a>
          <a href="#skills" style={styles.navLink}>Skills</a>
          <a href="#projects" style={styles.navLink}>Projects</a>
          <a href="#contact" style={styles.navLink}>Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <img src={profile} alt="Profile" style={styles.profileImg} />
        <h1 style={styles.heroTitle}>Farsana - Frontend Developer</h1>
        <p style={styles.heroSubtitle}>
          Frontend Developer | React Specialist | UI Enthusiast
        </p>
        <a href="#projects" style={styles.button}>My Projects</a>
      </section>

      {/* ABOUT */}
      <section id="about" style={styles.section}>
        <h2 style={styles.sectionTitle}>About Me</h2>
        <p style={styles.text}>
          I’m Farsana, a Frontend Developer passionate about creating modern,
          responsive, and user-friendly web applications. I love turning ideas
          into clean and functional digital experiences using React and modern
          web technologies.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" style={styles.sectionAlt}>
        <h2 style={styles.sectionTitle}>Skills</h2>
        <div style={styles.skillContainer}>
          {skills.map((skill, index) => (
            <div key={index} style={styles.skillCard}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={styles.section}>
        <h2 style={styles.sectionTitle}>Projects</h2>
        <div style={styles.projectGrid}>
          {projects.map((project, index) => (
            <div key={index} style={styles.projectCard}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p style={{ fontWeight: "bold", marginTop: "10px" }}>
                {project.tech}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={styles.sectionAlt}>
        <h2 style={styles.sectionTitle}>Contact Me</h2>
        <form style={styles.form}>
          <input type="text" placeholder="Your Name" style={styles.input} />
          <input type="email" placeholder="Your Email" style={styles.input} />
          <textarea
            placeholder="Your Message"
            rows="5"
            style={styles.textarea}
          ></textarea>
          <button type="submit" style={styles.button}>
            Send Message
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © {new Date().getFullYear()} Farsana | Built with React
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#ffffff",
    color: "#000000",
    scrollBehavior: "smooth",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 40px",
    backgroundColor: "#ffffff",
    position: "sticky",
    top: 0,
  },
  navLink: {
    marginLeft: "20px",
    textDecoration: "none",
    color: "#0fff9a",
    fontWeight: "bold",
  },
  hero: {
    height: "90vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
    padding: "20px",
  },
  heroTitle: {
    fontSize: "48px",
    marginBottom: "20px",
  },
  heroSubtitle: {
    fontSize: "20px",
    marginBottom: "30px",
    color: "#475569",
  },
  button: {
    padding: "12px 25px",
    backgroundColor: "#00df9a",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    textDecoration: "none",
    color: "#000",
    fontWeight: "bold",
  },
  section: {
    padding: "80px 40px",
    textAlign: "center",
    minHeight: "100vh",
  },
  sectionAlt: {
    padding: "80px 40px",
    textAlign: "center",
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
  },
  sectionTitle: {
    fontSize: "32px",
    marginBottom: "30px",
    color: "#00df9a",
  },
  text: {
    maxWidth: "700px",
    margin: "0 auto",
    color: "#334155",
  },
  skillContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "20px",
    maxWidth: "800px",
    margin: "0 auto",
  },
  skillCard: {
    padding: "20px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    border: "1px solid rgba(0,0,0,0.05)",
    fontWeight: "600",
    transition: "0.3s",
    cursor: "pointer",
  },
  projectGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  projectCard: {
    backgroundColor: "#1e293b",
    padding: "20px",
    borderRadius: "10px",
    color: "#ffffff",
  },
  form: {
    maxWidth: "500px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  footer: {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#0f172a",
    color: "#94a3b8",
  },
  profileImg: {
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid #00df9a",
  },
};