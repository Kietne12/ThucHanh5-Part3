const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { ensureAuth } = require("../middleware/auth");  

router.get("/",ensureAuth, productController.getAllProducts);

router.get("/new",ensureAuth, productController.newProductForm);

router.post("/",ensureAuth, productController.createProduct);

router.get("/:id/edit",ensureAuth, productController.editProductForm);

router.put("/:id",ensureAuth, productController.updateProduct);

router.delete("/:id",ensureAuth, productController.deleteProduct);

module.exports = router;
