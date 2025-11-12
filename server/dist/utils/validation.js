"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLogin = exports.validateRegistration = void 0;
const validateRegistration = (data) => {
    const errors = {};
    if (!data.username || data.username.trim().length < 3) {
        errors.username = 'Username must be at least 3 characters long.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.email = 'Invalid email address.';
    }
    if (!data.password || data.password.length < 6) {
        errors.password = 'Password must be at least 6 characters long.';
    }
    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
exports.validateRegistration = validateRegistration;
const validateLogin = (data) => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.email = 'Invalid email address.';
    }
    if (!data.password) {
        errors.password = 'Password is required.';
    }
    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
exports.validateLogin = validateLogin;
