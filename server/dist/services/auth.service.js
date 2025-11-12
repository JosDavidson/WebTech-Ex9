"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateToken = exports.loginUser = exports.registerUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = require("../models/user.model"); // Assuming you have a User model defined
const saltRounds = 10;
const registerUser = async (userData) => {
    const hashedPassword = await bcrypt_1.default.hash(userData.password, saltRounds);
    const newUser = new user_model_1.UserModel({
        ...userData,
        password: hashedPassword,
    });
    return await newUser.save();
};
exports.registerUser = registerUser;
const loginUser = async (email, password) => {
    const user = await user_model_1.UserModel.findOne({ email });
    if (!user) {
        throw new Error('User not found');
    }
    const isMatch = await bcrypt_1.default.compare(password, user.password);
    if (!isMatch) {
        throw new Error('Invalid credentials');
    }
    const token = jsonwebtoken_1.default.sign({ id: user._id }, process.env.JWT_SECRET || 'your_jwt_secret', { expiresIn: '1h' });
    return { token, user };
};
exports.loginUser = loginUser;
const validateToken = (token) => {
    try {
        return jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');
    }
    catch (error) {
        return null;
    }
};
exports.validateToken = validateToken;
