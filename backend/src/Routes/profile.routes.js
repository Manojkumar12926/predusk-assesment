const router = require('express').Router();
const controller = require('../controller/profile.controller');

router.post('/', controller.createProfile);
router.get('/', controller.getProfile);
router.put('/', controller.updateProfile);

module.exports = router;
