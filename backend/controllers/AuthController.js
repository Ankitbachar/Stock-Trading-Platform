const User = require("../model/UserModel");
const {createSecretToken} = require("../util/SecretToken");
const bcrypt = require("bcrypt");

module.exports.Signup = async (req, res, next) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Request body is empty", success: false });
    }
    const { email, password, username, createdAt } = req.body;
    
    if (!email || !password || !username) {
      return res.status(400).json({ message: "Email, password, and username are required", success: false });
    }
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ message: "User already exists", success: false });
    }
    const user = await User.create({ email, password, username, createdAt });
    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
    });
    res
      .status(201)
      .json({ message: "User signed in successfully", success: true, user });
    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false, error: error.message });
  }
};