const Supplier = require("../model/Supplier");


// Hiển thị tất cả nhà cung cấp
exports.getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render("suppliers/index", { 
      suppliers, 
      title: "Suppliers", 
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Form thêm nhà cung cấp mới
exports.newSupplierForm = (req, res) => {
  res.render("suppliers/new", { 
    title: "Add Supplier",
    supplier: null, 
    user: req.session.userId 
  });
};

// Tạo nhà cung cấp mới
exports.createSupplier = async (req, res) => {
  try {
    await Supplier.create(req.body);
    res.redirect("/suppliers");
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Form chỉnh sửa nhà cung cấp
exports.editSupplierForm = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    res.render("suppliers/edit", { 
      supplier, 
      title: "Edit Supplier", 
      user: req.session.userId 
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Cập nhật nhà cung cấp
exports.updateSupplier = async (req, res) => {
  try {
    await Supplier.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/suppliers");
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Xóa nhà cung cấp
exports.deleteSupplier = async (req, res) => {
  try {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect("/suppliers");
  } catch (err) {
    res.status(500).send(err.message);
  }
};
