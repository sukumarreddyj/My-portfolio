import skills from "../data/skills"
import Section from "../components/Section"
import "../styling/Skills.css"

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skills-grid">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="skill-card">
            <h3>{category}</h3>
            <ul>
              {items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
export default Skills
