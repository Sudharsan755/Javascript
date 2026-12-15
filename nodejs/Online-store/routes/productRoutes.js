const express = require('express');
const router = express.Router();

const {
    getallproducts,searchProducts,
    filterProducts,sortProducts,
    getPaginatedProducts,updateProduct,
    createProduct,replaceProduct}=require('../controllers/productController');
router.get('/search',searchProducts);
router.get('/',getallproducts);
router.get('/sort',sortProducts);
router.get('/filter',filterProducts);
router.get('/paginate',getPaginatedProducts);
router.patch('/:id',updateProduct);
router.post('/',createProduct);
router.put('/:id', replaceProduct);

module.exports=router;