const express = require("express")
const router = express.Router();
const {getProduct, createProduct, updateProduct,deleteProduct} = require('../controller/productController')
router.get('/products', getProduct);
router.post('/products',createProduct);
router.put('/products/:id',updateProduct);
router.delete('/products/:id',deleteProduct);
module.exports = router;