const router = require('express').Router();
const controller = require('../controller/search.controller');

router.get('/', controller.search);
router.get('/projects', controller.projectsBySkill);
router.get('/skills/top', controller.topSkills);

module.exports = router;
