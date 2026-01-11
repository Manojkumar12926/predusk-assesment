require('dotenv').config();
const mongoose = require('mongoose');
const Profile = require('../models/Profile');

mongoose.connect(process.env.MONGO_URI);

(async () => {
  await Profile.deleteMany();

  await Profile.create({
    name: "Shyam Sunder",
    email: "shyam@example.com",
    education: "MCA",
    skills: ["JavaScript", "Node.js", "Python", "MongoDB"],
    projects: [
      {
        title: "Me-API Playground",
        description: "Personal API project",
        links: ["https://github.com/yourrepo"]
      }
    ],
    work: ["Backend Developer Intern"],
    links: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourprofile",
      portfolio: "https://yourportfolio.com"
    }
  },{
    name: "Manoj Yadav",
    email: "Manoj@example.com",
    education: "MCA",
    skills: ["JavaScript", "Node.js", "Python", "MongoDB"],
    projects: [
      {
        title: "Me-API Playground",
        description: "Personal API project",
        links: ["https://github.com/yourrepo"]
      }
    ],
    work: ["Backend Developer Intern"],
    links: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourprofile",
      portfolio: "https://yourportfolio.com"
    }
  });

  console.log("✅ Profile Seeded");
  process.exit();
})();
