const API_URL = process.env.NEXT_PUBLIC_API_URL;
import axios from 'axios';

export const getProfile = async () => {
  const res = await axios.get('http://localhost:5000/profile');
  return res.data;
};


export async function getProjectsBySkill(skill) {
  const res = await fetch(`${API_URL}/projects?skill=${skill}`);
  return res.json();
}

export async function searchAll(query) {
  const res = await fetch(`${API_URL}/search?q=${query}`);
  return res.json();
}
