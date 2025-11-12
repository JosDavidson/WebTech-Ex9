import { User } from '../types';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/user.model'; // Assuming you have a User model defined

const saltRounds = 10;

export const registerUser = async (userData: User) => {
    const hashedPassword = await bcrypt.hash(userData.password, saltRounds);
    const newUser = new UserModel({
        ...userData,
        password: hashedPassword,
    });
    return await newUser.save();
};

export const loginUser = async (email: string, password: string) => {
    const user = await UserModel.findOne({ email });
    if (!user) {
        throw new Error('User not found');
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error('Invalid credentials');
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'your_jwt_secret', { expiresIn: '1h' });
    return { token, user };
};

export const validateToken = (token: string) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');
    } catch (error) {
        return null;
    }
};