export const validateRegistration = (data: { username: string; email: string; password: string }) => {
    const errors: { username?: string; email?: string; password?: string } = {};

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

export const validateLogin = (data: { email: string; password: string }) => {
    const errors: { email?: string; password?: string } = {};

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