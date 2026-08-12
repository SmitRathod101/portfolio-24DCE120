import Header from "../Header";
import About from "../About";
import Skills from "../Skills";
import Footer from "../Footer";

function Home() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js"
  ];

  return (
    <>
      <Header name="Smit Rathod" themeColor="blue" />

      <main>
        <About />
        <Skills skillList={skills} />
      </main>

      <Footer />
    </>
  );
}

export default Home;