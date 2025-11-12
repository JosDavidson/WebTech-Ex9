"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const auth_service_1 = require("../services/auth.service");
const validation_1 = require("../utils/validation");
const authService = new auth_service_1.AuthService();
const register = async (req, res) => {
    const { error } = (0, validation_1.validateRegistration)(req.body);
    if (error)
        return res.status(400).send(error.details[0].message);
    try {
        const user = await authService.register(req.body);
        res.status(201).send({ message: 'User registered successfully', user });
    }
    catch (err) {
        res.status(500).send({ message: 'Error registering user', error: err.message });
    }
};
exports.register = register;
const login = async (req, res) => {
    const { error } = (0, validation_1.validateLogin)(req.body);
    if (error)
        return res.status(400).send(error.details[0].message);
    try {
        const token = await authService.login(req.body);
        res.status(200).send({ message: 'Login successful', token });
    }
    catch (err) {
        res.status(401).send({ message: 'Invalid credentials', error: err.message });
    }
};
exports.login = login;
