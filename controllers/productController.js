const Product = require("../model/Product");
const Supplier = require("../model/Supplier");


// Hiển thị tất cả sản phẩm
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("supplierId");
    res.render("products/index", { 
      products, 
      title: "Products", 
      user: req.session.userId 
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Form thêm sản phẩm mới
exports.newProductForm = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render("products/new", { 
      suppliers,
      product: null,
      title: "Add Product", 
      user: req.session.userId 
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Tạo sản phẩm mới
exports.createProduct = async (req, res) => {
  try {
    await Product.create(req.body);
    res.redirect("/products");
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Form chỉnh sửa sản phẩm
exports.editProductForm = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const suppliers = await Supplier.find();
    res.render("products/edit", { 
      product, 
      suppliers, 
      title: "Edit Product", 
      user: req.session.userId 
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Cập nhật sản phẩm
exports.updateProduct = async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/products");
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Xóa sản phẩm
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/products");
  } catch (err) {
    res.status(500).send(err.message);
  }
};
