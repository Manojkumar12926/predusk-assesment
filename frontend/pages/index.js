import { useEffect, useState } from 'react';
import { getProfile } from '../services/api';

export default function Home() {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    getProfile().then(data => {
      console.log('FULL API DATA:', data);
      setProfiles(data);
    });
  }, []);

  if (profiles.length === 0) return <p>Loading...</p>;

  return (
    <div>
      {profiles.map(profile => (
        <div key={profile._id} style={{ borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
          
          <h2>{profile.name}</h2>
          <p><b>Email:</b> {profile.email}</p>
          <p><b>Education:</b> {profile.education}</p>

          <h4>Skills</h4>
          <ul>
            {profile.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          <h4>Projects</h4>
          <ul>
            {profile.projects.map((project, index) => (
              <li key={index}>{project.title || project}</li>
            ))}
          </ul>

          <h4>Work</h4>
          <ul>
            {profile.work.map((w, index) => (
              <li key={index}>{w}</li>
            ))}
          </ul>

          <h4>Links</h4>
          <ul>
            <li><a href={profile.links.github}>GitHub</a></li>
            <li><a href={profile.links.linkedin}>LinkedIn</a></li>
            <li><a href={profile.links.portfolio}>Portfolio</a></li>
          </ul>

        </div>
      ))}
    </div>
  );
}
