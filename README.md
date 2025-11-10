# Standard Express API

A RESTful API backend built with Express.js, featuring user authentication, profile management, and social media functionality with image upload capabilities.

## Features

- **User Authentication**: Secure user registration with JWT-based authentication (access and refresh tokens)
- **Profile Management**: User profiles with customizable profile pictures and cover images
- **Image Upload**: Cloudinary integration for efficient image storage and management
- **Password Security**: Bcrypt hashing for secure password storage
- **Database**: MongoDB with Mongoose ODM for data persistence
- **File Handling**: Multer middleware for multipart/form-data file uploads
- **CORS Support**: Configurable CORS for cross-origin requests
- **Post & Comment System**: Models for posts and comments (ready for implementation)

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5.x
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **File Upload**: Multer
- **Cloud Storage**: Cloudinary
- **Password Hashing**: Bcrypt
- **Environment Variables**: dotenv

## Prerequisites

- Node.js (v14 or higher)
- MongoDB database (local or cloud instance)
- Cloudinary account (for image storage)
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd standard-express
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory and add the following environment variables:
```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key
JWT_REFRESH_EXPIRES_IN=30d
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
ORIGIN=http://localhost:3000
```

4. Ensure the `public` directory exists for temporary file storage:
```bash
mkdir public
```

## Running the Application

### Development Mode
```bash
npm run dev
```

The server will start on the port specified in your `.env` file (default: 8000).

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/v1/register`
- **Description**: Register a new user with profile and cover pictures
- **Content-Type**: `multipart/form-data`
- **Body**:
  - `username` (string, required)
  - `email` (string, required)
  - `password` (string, required, min 8 characters)
  - `profile_picture` (file, required)
  - `cover_picture` (file, required)
- **Response**: User object (without password and refreshToken)

## Project Structure

```
standard-express/
├── src/
│   ├── app.js              # Express app configuration
│   ├── index.js            # Server entry point
│   ├── controllers/        # Request handlers
│   │   └── auth.js         # Authentication controllers
│   ├── models/             # Mongoose models
│   │   ├── user.js         # User model
│   │   ├── post.js         # Post model
│   │   └── comment.js      # Comment model
│   ├── routes/             # API routes
│   │   └── auth.js         # Authentication routes
│   ├── middlewares/        # Custom middlewares
│   │   └── multer.js       # File upload configuration
│   ├── utils/              # Utility functions
│   │   └── cloudinary.js   # Cloudinary integration
│   └── db/                 # Database configuration
│       └── index.js        # MongoDB connection
├── public/                 # Temporary file storage
├── package.json
└── README.md
```

## Security Features

- Password hashing with bcrypt (salt rounds: 10)
- JWT token-based authentication
- Secure file upload handling
- Input validation and sanitization
- CORS configuration for secure cross-origin requests

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

## Author

itzpai

