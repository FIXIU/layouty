const router = require('express').Router();
const controller = require('../controllers/resourceController');
const requireLogin = require('../middleware/requireLogin');

router.get('/new', requireLogin, controller.newForm);
router.post('/', requireLogin, controller.create);

module.exports = router;
