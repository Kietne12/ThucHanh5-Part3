const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/SupplierController");
const { ensureAuth } = require("../middleware/auth");

router.get("/",ensureAuth, supplierController.getAllSuppliers);

router.get("/new",ensureAuth, supplierController.newSupplierForm);

router.post("/",ensureAuth, supplierController.createSupplier);

router.get("/:id/edit",ensureAuth, supplierController.editSupplierForm);

router.put("/:id",ensureAuth, supplierController.updateSupplier);

router.delete("/:id",ensureAuth, supplierController.deleteSupplier);

module.exports = router;
