const router = require('express').Router();
const { healthCheck } = require('.././controller/health.controller');

router.get('/', healthCheck);

module.exports = router;
