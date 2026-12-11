import { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";

function Projects() {
  const [selected, setSelected] = useState(null);
  const [projects, setProjects] = useState([]);

useEffect(() => {
  fetch("/api/projects")
    .then((res) => res.json())
    .then((data) => setProjects(data))
    .catch((err) => console.log("Could not load projects:", err));
}, []);

  return (
    <section id="projects" className="projects">
      <div className="section-heading">
        <p className="section-subtitle">OUR WORK</p>
        <h2>Featured Projects</h2>
        <p>
          Explore some of our interior spaces created with elegance, comfort,
          and attention to detail.
        </p>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <div
  className="project-card"
   key={project._id}
  onClick={() => setSelected(project)}
>
            <img src={project.image} alt={project.alt} />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.text}</p>
            </div>
          </div>
        ))}
      </div>
      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button
            className="lightbox-close"
            aria-label="Close image"
            onClick={() => setSelected(null)}
          >
            <FaTimes />
          </button>
          <img
            src={selected.image}
            alt={selected.alt}
            onClick={(e) => e.stopPropagation()}
          />
          <p>{selected.title}</p>
        </div>
      )}
    </section>
  );
}

export default Projects;