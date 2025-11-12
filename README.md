# Electronics Price Catalog

## Overview
The Electronics Price Catalog application is designed to provide users with a comprehensive catalog of electronic products. It features a secure user authentication system that allows users to register and log in to access the catalog.

## Features
- User registration and login functionalities
- Secure authentication with password hashing
- Product listing with detailed views
- Responsive design for optimal viewing on various devices

## Technologies Used
- **Frontend**: React, TypeScript
- **Backend**: Node.js, Express, TypeScript
- **Database**: Prisma with a relational database
- **Containerization**: Docker

## Project Structure
```
electronics-price-catalog
├── client                # Frontend application
│   ├── package.json      # Client dependencies and scripts
│   ├── tsconfig.json     # TypeScript configuration for client
│   ├── public            # Public assets
│   │   └── index.html    # Main HTML file
│   └── src               # Source files for React app
│       ├── index.tsx     # Entry point for React app
│       ├── App.tsx       # Main App component
│       ├── components     # React components
│       │   ├── Auth      # Authentication components
│       │   │   ├── Login.tsx
│       │   │   └── Register.tsx
│       │   └── Catalog    # Catalog components
│       │       ├── ProductList.tsx
│       │       └── ProductItem.tsx
│       ├── services       # API service functions
│       │   └── api.ts
│       └── types          # TypeScript types
│           └── index.ts
├── server                # Backend application
│   ├── package.json      # Server dependencies and scripts
│   ├── tsconfig.json     # TypeScript configuration for server
│   └── src               # Source files for Node.js app
│       ├── index.ts      # Entry point for server app
│       ├── app.ts        # Express app setup
│       ├── controllers    # Controller functions
│       │   ├── auth.controller.ts
│       │   └── product.controller.ts
│       ├── routes         # Route definitions
│       │   ├── auth.routes.ts
│       │   └── product.routes.ts
│       ├── services       # Service functions
│       │   ├── auth.service.ts
│       │   └── product.service.ts
│       ├── middleware     # Middleware functions
│       │   └── auth.middleware.ts
│       ├── utils          # Utility functions
│       │   └── validation.ts
│       └── types          # TypeScript types
│           └── index.ts
├── prisma                # Database schema and migrations
│   ├── schema.prisma
│   └── migrations
│       └── README.md
├── .env.example          # Example environment variables
├── docker-compose.yml    # Docker configuration
├── Dockerfile            # Dockerfile for building the image
├── package.json          # Main project configuration
├── tsconfig.json         # Overall TypeScript configuration
├── .gitignore            # Files to ignore in version control
└── README.md             # Project documentation
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd electronics-price-catalog
   ```

2. Install dependencies for the client:
   ```
   cd client
   npm install
   ```

3. Install dependencies for the server:
   ```
   cd server
   npm install
   ```

4. Set up the database:
   - Update the `.env` file with your database credentials.
   - Run migrations using Prisma.

5. Start the application:
   - For the server:
     ```
     cd server
     npm run start
     ```
   - For the client:
     ```
     cd client
     npm start
     ```

## License
This project is licensed under the MIT License.