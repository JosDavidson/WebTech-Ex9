import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { validateRegistration, validateLogin } from '../utils/validation';

const authService = new AuthService();

export const register = async (req: Request, res: Response) => {
    const { error } = validateRegistration(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const user = await authService.register(req.body);
        res.status(201).send({ message: 'User registered successfully', user });
    } catch (err) {
        res.status(500).send({ message: 'Error registering user', error: err.message });
    }
};

export const login = async (req: Request, res: Response) => {
    const { error } = validateLogin(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const token = await authService.login(req.body);
        res.status(200).send({ message: 'Login successful', token });
    } catch (err) {
        res.status(401).send({ message: 'Invalid credentials', error: err.message });
    }
};