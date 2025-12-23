import Section from "../components/Section"
import certificate from "../data/Certification"

function Certifications(){

return(
    <Section id="certifications" title="Certifications">
       
        <ul>
            {certificate.map((certi,index) => (
                <li key={index}>
                    <b>{certi}</b>
                </li>
            ))}
        </ul>
    </Section>
)
}
export default Certifications