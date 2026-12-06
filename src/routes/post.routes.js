// const express = require("express");

// const router = express.Router();

// const {authMiddleware} = require("../middleware/auth.middleware");
//  const multer = require("multer");
// const  {createpostController}  = require("../controllers/post.controller");
//  const upload=multer({storage:multer.memoryStorage()})

// router.post('/',
//     authMiddleware,
//     upload.single('file'),
//     createPostController
// )

// module.exports = router;
const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const multer = require("multer");
const userModel = require("../model/user.model");
const { authMiddleware } = require("../middleware/auth.middleware");

const { createPostController } = require("../controllers/post.controller");

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/", authMiddleware, upload.single('image'), createPostController);

module.exports = router;


