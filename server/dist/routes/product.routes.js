"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_controller_1 = require("../controllers/product.controller");
const router = (0, express_1.Router)();
// Route to get all products
router.get('/', product_controller_1.getProducts);
// Route to get a product by ID
router.get('/:id', product_controller_1.getProductById);
// Route to create a new product
router.post('/', product_controller_1.createProduct);
// Route to update a product by ID
router.put('/:id', product_controller_1.updateProduct);
// Route to delete a product by ID
router.delete('/:id', product_controller_1.deleteProduct);
exports.default = router;
