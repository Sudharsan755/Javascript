const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');
const {
    getallproducts,
    updateProduct,
    createProduct,
    getProductById,
    deleteProduct
} = require('../controllers/productController');

router.get('/', getallproducts);
router.get('/:id', getProductById);
//here only admin can do crud operation
router.post('/', auth, isAdmin, createProduct);
router.put('/:id', auth, isAdmin, updateProduct);
router.patch('/:id', auth, isAdmin, updateProduct);
router.delete('/:id', auth, isAdmin, deleteProduct);

module.exports = router;
