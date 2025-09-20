const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const { swaggerUi, swaggerSpec } = require("./config/swagger");
const expressLayouts = require("express-ejs-layouts");
const MongoStore = require("connect-mongo");
const session = require("express-session");
const authRoutes = require("./routes/auth");
const User = require("./model/User");
const supplierRoutes = require("./routes/supplier");
const productRoutes = require("./routes/product");

dotenv.config();
const connectDB = require("./config/db"); // ✅ import db.js

// ✅ gọi connectDB()
connectDB();

const app = express();

// dùng layouts
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "layout");

// cấu hình session
app.use(session({
  secret: process.env.SESSION_SECRET || "secret123",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 } // 1 giờ
}));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));
app.use(async (req, res, next) => {
  res.locals.title = "My Shop";
  if (req.session.userId) { 
    try {
      const user = await User.findById(req.session.userId);
      res.locals.user = user; // full object
    } catch (err) {
      res.locals.user = null;
    }
  } else {
    res.locals.user = null;
  }
  next();
});

app.get("/", (req, res) => {
  res.render("index", { user: req.session.userId || null });
});
app.use("/auth", authRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/suppliers", supplierRoutes);
app.use("/products", productRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
