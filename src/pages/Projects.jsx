function Projects() {
  const projects = [
    "Student Portfolio",
    "Student Management System",
    "Task Manager"
  ];

  return (
    <main className="page">
      <h1>My Projects</h1>

      <div className="projects">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project}</h2>
            <p>This is one of my academic projects.</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Projects;