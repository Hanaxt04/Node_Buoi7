const router = require('express').Router();
const ctrl = require('../controllers/productController');

router.post('/', ctrl.createProduct);

module.exports = router;