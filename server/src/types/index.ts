export interface User {
    id: string;
    username: string;
    email: string;
    password: string; // hashed password
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
}