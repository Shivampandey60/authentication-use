// controller works how the api are works
//   api ke ander kya hoga or kaise hoga ye sab isme likha raehga
const jwt = require("jsonwebtoken");
const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");
async function resgitercontroller(req, res) {
  const { username, password } = req.body;
  const isuseralreadyexits = await userModel.findOne({ username });
  if (isuseralreadyexits) {
    res.status(400).json({ message: "user already exits" });
  }
  const user = await userModel.create({ 
    username,
     password: await bcrypt.hash(password, 10)
     });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.cookie("token", token);

  res.status(201).json({
    message: "user created successfully",
    user,
  });
}
async function logincontroller(req, res) {
  const { username, password } = req.body;
  const user = await userModel.findOne({ username });
  if (!user) {
    res.status(400).json({
      message: "user not found",
    });
  }

const ispasswordvalid = await bcrypt.compare(password, user.password)
;
if (!ispasswordvalid) {
  res.status(400).json({
    message: "invalid password",

  });
}
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
res.cookie("token", token);
res.status(200).json({
  message: "login successfully",
  user: {
    username: user.username,
    id: user._id,
    password: user.password,
  },
});
}
module.exports = {
  resgitercontroller,
  logincontroller,
};
