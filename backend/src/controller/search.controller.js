const Profile = require('../models/Profile');

exports.search = async (req, res) => {
  const { q } = req.query;
  const profile = await Profile.findOne();

  const results = {
    skills: profile.skills.filter(s => s.toLowerCase().includes(q.toLowerCase())),
    projects: profile.projects.filter(p =>
      p.title.toLowerCase().includes(q.toLowerCase())
    )
  };

  res.json(results);
};

exports.projectsBySkill = async (req, res) => {
  const { skill } = req.query;
  const profile = await Profile.findOne();

  const projects = profile.projects.filter(p =>
    profile.skills.includes(skill)
  );

  res.json(projects);
};

exports.topSkills = async (req, res) => {
  const profile = await Profile.findOne();
  res.json(profile.skills);
};
