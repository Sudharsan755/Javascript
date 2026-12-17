const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');
const { createOrder, getMyOrders, getAllOrders } = require('../controllers/orderController');

router.post('/', auth, createOrder);
router.get('/my', auth, getMyOrders);
router.get('/', auth, isAdmin, getAllOrders);

module.exports = router;