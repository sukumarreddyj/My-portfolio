import Navbar from "./components/Navbar"
import Home from "./sections/Home"
import About from "./sections/About"
import Skills from "./sections/Skills"
import Projects from "./sections/Projects"
// import Certifications from "./sections/Certifications"
import Resume from "./sections/Resume"
import Contact from "./sections/Contact"
import Footer from "./components/Footer"
function App() {
  return (<>
  <Navbar/>
  <Home/>
  <About/>
  <Skills/>
  <Projects/>
  {/* <Certifications/> */}
  <Resume/>
  <Contact/>
  <Footer/>
  </>)
}

export default App
