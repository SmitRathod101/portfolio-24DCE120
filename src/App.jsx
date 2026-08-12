import Header from "./Header";
import About from "./About";
import Skills from "./Skills";
import Footer from "./Footer";

function App() {
  const skills = ["HTML", "CSS", "JavaScript", "React","Django","Python","SQL","GitHub","Bootstrap"];

  return (
    <div>
      <Header name="Smit Rathod" />

      <About />

      <h2>My Skills</h2>
      <Skills skillList={skills} />

      <Footer />
    </div>
  );
}

export default App;