const User = require("../model/User");

module.exports = {
  getRegister: (req, res) => {
    res.render("auth/register", { 
      title: "Register",
      error: null, 
      user: req.session.userId 
    });
  },

  postRegister: async (req, res) => {
    try {
      const { username, password, email, phone } = req.body;
      const user = new User({ username, password, email, phone });
      await user.save();
      res.redirect("/auth/login");
    } catch (err) {
      res.render("auth/register", { 
        error: "Đăng ký thất bại", 
        title: "Register",
        user: req.session.userId 
      });
    }
  },

  getLogin: (req, res) => {
    res.render("auth/login", { 
      error: null,
      title: "Login", 
      user: req.session.userId 
    });
  },

  postLogin: async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await User.findOne({ username });
      if (!user) return res.render("auth/login", { error: "Người dùng không tồn tại", title: "Login" });

      const isMatch = await user.comparePassword(password);
      if (!isMatch) return res.render("auth/login", { error: "Sai mật khẩu", title: "Login" });

      req.session.userId = user._id;
      res.redirect("/");
    } catch (err) {
      res.render("auth/login", { error: "Đăng nhập thất bại", title: "Login" });
    }
  },

  logout: (req, res) => {
    req.session.destroy(() => res.redirect("/auth/login"));
  },
};
