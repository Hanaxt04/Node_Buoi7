const router = require('express').Router();
const ctrl = require('../controllers/inventoryController');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);

router.post('/Add_stock', ctrl.addStock);
router.post('/Remove_stock', ctrl.removeStock);
router.post('/reservation', ctrl.reserve);
router.post('/sold', ctrl.sold);

module.exports = router;