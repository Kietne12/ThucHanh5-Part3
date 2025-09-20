const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

router.get("/", async (req, res) => {
  const suppliers = await Supplier.find();
  const { supplierId, search } = req.query;

  let query = {};
  if (supplierId) query.supplier = supplierId;
  if (search) query.name = new RegExp(search, "i");

  const products = await Product.find(query).populate("supplier");
  res.render("index", { products, suppliers, title: "Home" });
});

module.exports = router;
