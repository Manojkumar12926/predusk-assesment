import { useState } from 'react';
import { searchAll } from '../services/api';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);

  const handleSearch = async () => {
    const data = await searchAll(query);
    setResults(data);
  };

  return (
    <div>
      <h1>Search</h1>

      <input
        placeholder="Search skills or projects"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {results && (
        <>
          <h3>Skills</h3>
          <ul>
            {results.skills.map(skill => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>

          <h3>Projects</h3>
          <ul>
            {results.projects.map((project, index) => (
              <li key={project._id || index}>{project.title}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
