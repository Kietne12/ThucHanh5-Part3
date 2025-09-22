const express = require("express");
const router = express.Router();
const authController = require("../controllers/AuthController");
const { ensureGuest } = require("../middleware/auth");

router.get("/register", ensureGuest, authController.getRegister);

router.post("/register", authController.postRegister);

router.get("/login", ensureGuest, authController.getLogin);

router.post("/login", authController.postLogin);

router.

router.get("/logout", authController.logout);


module.exports = router;
