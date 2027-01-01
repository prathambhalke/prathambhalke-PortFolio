import "./App.css";
import About from "./Components/About";
import Blogs from "./Components/Blogs";
import Contact from "./Components/Contact";
import Experience from "./Components/Experience";
import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import Projects from "./Components/Projects";
import Skills from "./Components/Skills";
import SocialLinks from "./Components/SocialLinks";

function App() {
  return (
    <div className="App">
      <Navbar />
      <SocialLinks />
      <main>
        <Home />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Blogs />
        <Contact />
      </main>
    </div>
  );
}

export default App;
