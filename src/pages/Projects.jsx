import { useEffect, useState } from "react";

function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");

  const fetchRepositories = () => {
    setLoading(true);
    setError(null);

    fetch("https://api.github.com/users/SmitRathod101/repos")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch repositories");
        }

        return res.json();
      })
      .then((data) => {
        setRepos(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRepositories();
  }, []);

  if (loading) {
    return (
      <main className="page">
        <h1>My GitHub Projects</h1>
        <p>Loading repositories...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <h1>My GitHub Projects</h1>

        <p>Error: {error}</p>

        <button onClick={fetchRepositories}>
          Retry
        </button>
      </main>
    );
  }

  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page">
      <h1>My GitHub Projects</h1>

      <input
        type="text"
        placeholder="Search repositories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredRepos.length === 0 ? (
        <p>No repositories found.</p>
      ) : (
        <div className="projects">
          {filteredRepos.map((repo) => (
            <div className="project-card" key={repo.id}>
              <h2>{repo.name}</h2>

              <p>
                ⭐ Stars: {repo.stargazers_count}
              </p>

              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
              >
                View Repository
              </a>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Projects;