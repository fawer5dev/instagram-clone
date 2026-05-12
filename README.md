# Instagram Clone

A full-stack Instagram clone built with the MERN stack (MongoDB, Express, React, Node.js). Features user authentication, image uploads, following system, and a personalized feed.

## Features

- **User Authentication** - Register and login with JWT-based authentication
- **Image Posts** - Upload images with captions (stored in MongoDB GridFS)
- **User Profiles** - View profiles with post grids, edit your profile and profile picture
- **Follow System** - Follow/unfollow users, view followers and following lists
- **Personalized Feed** - See posts from users you follow
- **Explore Page** - Discover posts from all users
- **Likes** - Like and unlike posts
- **User Search** - Search for users by username or name
- **Responsive Design** - Mobile-friendly UI built with Tailwind CSS

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, React Router, Axios, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB with GridFS for image storage |
| Authentication | JWT (JSON Web Tokens), bcrypt |

## Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- [MongoDB](https://www.mongodb.com/) running locally on port 27017

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Instagram-Clone
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

   Or install manually:
   ```bash
   npm install
   cd server && npm install --legacy-peer-deps
   cd ../client && npm install --legacy-peer-deps
   ```

3. **Configure environment variables**
   
   Copy the example env file and update values:
   ```bash
   cp .env.example server/.env
   ```

   Edit `server/.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/instagram-clone
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_EXPIRES_IN=7d
   CLIENT_URL=http://localhost:3000
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your machine:
   ```bash
   mongod
   ```

## Running the App

### Development Mode

Run both server and client concurrently:
```bash
npm run dev
```

Or run them separately:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

### Production Build

```bash
cd client
npm run build
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/auth/me` | Get current authenticated user |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/search?q=query` | Search users |
| GET | `/api/users/:id` | Get user profile |
| PUT | `/api/users/:id` | Update user profile |
| PUT | `/api/users/:id/picture` | Update profile picture |
| POST | `/api/users/:id/follow` | Follow a user |
| DELETE | `/api/users/:id/follow` | Unfollow a user |
| GET | `/api/users/:id/followers` | Get user's followers |
| GET | `/api/users/:id/following` | Get users being followed |
| GET | `/api/users/:id/posts` | Get user's posts |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get feed (posts from followed users) |
| GET | `/api/posts/explore` | Get all posts (explore) |
| POST | `/api/posts` | Create a new post |
| GET | `/api/posts/:id` | Get a single post |
| DELETE | `/api/posts/:id` | Delete a post |
| POST | `/api/posts/:id/like` | Like a post |
| DELETE | `/api/posts/:id/like` | Unlike a post |

### Images
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/images/:id` | Get image by ID |

## Project Structure

```
Instagram-Clone/
├── client/                     # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── context/            # React Context (Auth)
│   │   ├── hooks/              # Custom React hooks
│   │   ├── pages/              # Page components
│   │   ├── services/           # API service functions
│   │   ├── utils/              # Utility functions
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
│
├── server/                     # Express Backend
│   ├── config/                 # Database configuration
│   ├── controllers/            # Route handlers
│   ├── middleware/             # Auth & upload middleware
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # API routes
│   ├── index.js                # Server entry point
│   └── package.json
│
├── .env.example                # Environment variables template
├── .gitignore
├── package.json                # Root package.json with scripts
└── README.md
```

## Screenshots

### Login Page
Clean, Instagram-styled login form with email and password authentication.

### Feed
Personalized feed showing posts from users you follow with like functionality.

### Profile
User profile displaying post grid, follower/following counts, and edit options.

### Create Post
Modal for uploading images with caption support and image preview.

## User Stories Completed

- [x] User can register for an account storing their name, email/username and password then login to the app using their credentials
- [x] User can create a post and store images to the server (stored in MongoDB GridFS)
- [x] User has a profile that displays all the images they have uploaded
- [x] User can follow other users
- [x] User can see other users posts (people who the user follows)
- [x] User can see a global feed of images (Explore page)

## Future Enhancements

- [ ] Real-time feed updates with Socket.io
- [ ] Direct messaging between users
- [ ] Stories feature
- [ ] Comments on posts
- [ ] Post sharing
- [ ] Notifications
- [ ] Hashtags and mentions

## License

MIT
