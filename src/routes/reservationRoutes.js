const router = require('express').Router();
const controller = require('../controllers/reservationController');
const requireLogin = require('../middleware/requireLogin');

router.get('/new', controller.newForm);
router.post('/', controller.create);
router.get('/list', requireLogin, controller.list);

module.exports = router;
