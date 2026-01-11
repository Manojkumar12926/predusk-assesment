exports.healthCheck = (req, res) => {
  res.json({ status: 'OK', uptime: process.uptime() });
};
