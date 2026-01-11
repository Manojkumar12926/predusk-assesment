import { useState } from 'react';
import { getProjectsBySkill } from '../services/api';

export default function Projects() {
  const [skill, setSkill] = useState('');
  const [projects, setProjects] = useState([]);

  const handleSearch = async () => {
    const data = await getProjectsBySkill(skill);
    setProjects(data);
  };

  return (
    <div>
      <h1>Projects by Skill</h1>

      <input
        placeholder="Enter skill (e.g. Python)"
        value={skill}
        onChange={e => setSkill(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      <ul>
        {projects.map(project => (
          <li key={project.id}>
            <strong>{project.title}</strong><br />
            {project.description}<br />
            <a href={project.link}>Project Link</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
