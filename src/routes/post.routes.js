const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const userModel = require("../model/user.model");
const authmiddleware = require("../middleware/auth.middleware");
 const multer = require("../middleware/multer");

 const upload=multer({storage:multer.memoryStorage()})


router.post("/", authmiddleware,
    
    createPostController);


module.exports = router;
