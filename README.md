# 🌐 SocialHub - Modern Social Media Platform

A full-stack social networking web application built with React, Express.js, MongoDB, and TailwindCSS. This professional-grade project features smooth animations, modern UI design, and comprehensive social features including posts, comments, likes, and follows.

## 🌟 Features

### User Features
- **User Authentication**: Secure registration and login with JWT tokens
- **User Profiles**: Customizable profiles with bio and avatar
- **Create Posts**: Share thoughts with text and image support
- **Like System**: Like and unlike posts with animated feedback
- **Comments**: Engage with posts through comments
- **Follow System**: Follow and unfollow other users
- **Feed**: View posts from all users in chronological order
- **User Timeline**: View posts from specific users on their profile
- **Real-time Updates**: Instant UI updates for likes, comments, and follows

### Technical Features
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Modern UI**: Clean, professional interface with gradient accents
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **RESTful API**: Well-structured backend with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Input Validation**: Server-side validation with express-validator
- **Error Handling**: Comprehensive error handling throughout the application
- **CORS Configuration**: Properly configured for cross-origin requests

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready animation library
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client for API requests
- **date-fns** - Date formatting utilities

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-Origin Resource Sharing

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **MongoDB** (v4.4 or higher) - Make sure MongoDB is running on your machine
- **npm** or **yarn** - Package manager

## 🚀 Setup Instructions

### 1. Navigate to Project Directory

```bash
cd Task2Horizon
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/socialhub
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

Seed the database with sample data:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Navigate to the frontend directory (in a new terminal):

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

## 📁 Project Structure

```
Task2Horizon/
├── backend/
│   ├── models/          # Database models (User, Post, Comment)
│   ├── routes/          # API routes (auth, users, posts)
│   ├── middleware/      # Custom middleware (auth)
│   ├── seed.js          # Database seed script
│   ├── server.js        # Express server entry point
│   ├── package.json     # Backend dependencies
│   └── .env.example     # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/   # React components (Navbar, PostCard)
│   │   ├── context/      # React context (Auth)
│   │   ├── pages/        # Page components (Home, Login, Register, Profile, CreatePost)
│   │   ├── lib/          # Utility functions and API client
│   │   ├── App.jsx       # Main app component with routing
│   │   ├── main.jsx      # React entry point
│   │   └── index.css     # Global styles with Tailwind
│   ├── index.html        # HTML template
│   ├── vite.config.js    # Vite configuration
│   ├── tailwind.config.js # TailwindCSS configuration
│   └── package.json      # Frontend dependencies
└── README.md            # This file
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/:id/follow` - Follow a user
- `POST /api/users/:id/unfollow` - Unfollow a user
- `GET /api/users/search/:query` - Search users

### Posts
- `GET /api/posts` - Get all posts (with pagination)
- `GET /api/posts/:id` - Get single post
- `GET /api/posts/user/:userId` - Get user's posts
- `POST /api/posts` - Create new post
- `POST /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comments` - Add comment to post
- `DELETE /api/posts/:id` - Delete post

## 👤 Sample Users

After running the seed script, you can login with any of these accounts:

- **john_doe** (john@example.com) - password: password123
- **jane_smith** (jane@example.com) - password: password123
- **mike_wilson** (mike@example.com) - password: password123
- **sarah_jones** (sarah@example.com) - password: password123
- **alex_brown** (alex@example.com) - password: password123

## 🎨 Design Features

- **Color Scheme**: Professional blue-indigo gradient with clean grays
- **Typography**: Modern sans-serif fonts for readability
- **Animations**: 
  - Fade-in effects for page loads
  - Slide-up animations for cards
  - Scale animations for buttons
  - Heart animation for likes
  - Smooth transitions for all interactions
- **Responsive**: Fully responsive design for all screen sizes
- **Micro-interactions**: Hover states, button presses, and feedback animations

## 🧪 Testing the Application

1. **Register a new account** at `/register`
2. **Login** with your credentials at `/login` (or use sample accounts)
3. **View the feed** at `/` to see all posts
4. **Create a post** at `/create`
5. **Like posts** by clicking the heart button
6. **Comment on posts** by expanding the comments section
7. **View profiles** at `/profile` or `/profile/:id`
8. **Follow users** from their profile page
9. **Delete your own posts** using the trash icon

## 📝 Sample Data

The seed script includes:
- 5 sample users with different profiles
- 8 sample posts with various content
- 7 sample comments across posts
- Follow relationships between users
- Like interactions on posts

## 🔒 Security Features

- **Password Hashing**: All passwords are hashed using bcrypt
- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: API routes protected with authentication middleware
- **Input Validation**: Server-side validation to prevent injection attacks
- **CORS**: Configured to allow only specific origins
- **Environment Variables**: Sensitive data stored in environment variables

## 🚀 Deployment

### Backend Deployment (e.g., Render, Heroku)

1. Set environment variables in your hosting platform
2. Deploy the backend code
3. Update the MongoDB URI to use a cloud MongoDB instance (MongoDB Atlas)

### Frontend Deployment (e.g., Vercel, Netlify)

1. Update the API URL in `frontend/src/lib/api.js` to point to your deployed backend
2. Build the frontend: `npm run build`
3. Deploy the `dist` folder

## 🤝 Contributing

This is a portfolio project. Feel free to fork and customize it for your own use.

## 📄 License

MIT License - Feel free to use this project for learning and portfolio purposes.

## 👨‍💻 Author

**Task 2: Social Media Platform**
Full Stack Developer

This project demonstrates proficiency in:
- React and modern frontend development
- Node.js and Express.js backend development
- MongoDB database design and management
- RESTful API design and implementation
- Authentication and authorization
- Responsive UI design with TailwindCSS
- Animation and micro-interactions with Framer Motion
- Full-stack application architecture

---

**Note**: This project is designed for educational and portfolio purposes. For production use, additional security measures and optimizations should be implemented.
