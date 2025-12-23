import { projects } from "../data/Projects"
import Section from "../components/Section"
import "../styling/Project.css"


function Projects(){
    return (
       <Section id="projects" title="Projects">
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-tech">{project.tech}</p>

              <div className="project-actions">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    GitHub
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    Live
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
    )
}
export default Projects