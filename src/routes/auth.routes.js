

 const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const userModel = require("../model/user.model");
const { resgitercontroller, logincontroller } = require("../controllers/auth.controller");




router.post("/register", resgitercontroller);
router.post("/login", logincontroller);

module.exports = router;

