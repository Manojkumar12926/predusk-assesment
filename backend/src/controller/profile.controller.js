const Profile = require('../models/Profile');

exports.createProfile = async (req, res) => {
    console.log(res.body)
  const profile = await Profile.create(req.body);
  res.status(201).json(profile);
};

exports.getProfile = async (req, res) => {
  const profile = await Profile.find();
  res.json(profile);
};

exports.updateProfile = async (req, res) => {
  const profile = await Profile.findOneAndUpdate({}, req.body, { new: true });
  res.json(profile);
};
