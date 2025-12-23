import Section from "../components/Section"

function Resume(){
    return(
        <Section id="resume" title="Resume">
           
            <p>You can download my resume to learn more about my education,
        skills,project and experience.</p>
         <div style={{ marginTop: '24px' }}>
            <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn">Download Resume</a>
        </div>
        </Section>
    )
}
export default Resume