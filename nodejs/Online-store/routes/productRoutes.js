const express= require('express');
const router = express.Router();
const {getallproducts}=require('../controllers/productController');
router.get('/',getallproducts);
module.exports=router;