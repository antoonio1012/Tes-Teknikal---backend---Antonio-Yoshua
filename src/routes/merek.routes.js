const {Router} = require('express');
const controller = require('../controller/merek.controller');
const router = Router();

router.post('/createPostMerek', controller.createPostMerek);

module.exports = router;