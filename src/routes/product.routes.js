const {Router} = require('express');
const controller = require('../controller/product.controller');
const router = Router();

router.post('/createPostProduct', controller.createPostProduct);
router.get('/product', controller.getProduct);
router.get('/product/:id', controller.getProductById);
router.put('/product/:id', controller.updateProduct);
router.delete('/product/:id', controller.deletedProduct);

module.exports = router;