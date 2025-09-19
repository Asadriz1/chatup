# 🚀 ChatUp - Modern Chat & Video Calling Platform

A full-stack real-time messaging and video calling application built with modern web technologies. Perfect for language exchange, team communication, and connecting people worldwide.

## ✨ Features

### 💬 Real-time Messaging
- Instant messaging with typing indicators
- Message reactions and emoji support
- Online/offline status indicators
- Message history and persistence

### 📹 Video & Audio Calls
- High-quality 1-on-1 video calls
- Group video conferencing
- Screen sharing capabilities
- Call recording functionality

### 🔐 Authentication & Security
- JWT-based authentication
- Protected routes and middleware
- Secure password hashing
- Cookie-based session management

### 🌍 Language Exchange Platform
- Connect with native speakers worldwide
- Profile-based language matching
- Cultural exchange features
- Learning progress tracking

### 🎨 Modern UI/UX
- 32 beautiful themes with DaisyUI
- Responsive design for all devices
- Dark/light mode support
- Smooth animations and transitions

### ⚡ Technical Excellence
- Real-time communication with Stream.io
- Global state management with Zustand
- Efficient data fetching with TanStack Query
- Comprehensive error handling
- Scalable architecture

## 🛠️ Tech Stack

**Frontend:**
- React 19 with modern hooks
- Vite for fast development
- TailwindCSS + DaisyUI for styling
- TanStack Query for data management
- Zustand for state management
- Stream.io SDK for real-time features

**Backend:**
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- Stream.io for chat/video infrastructure
- bcryptjs for password security

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account
- Stream.io account

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/chatup.git
cd chatup
```

### 2. Environment Setup

#### Backend Environment (`/backend/.env`)
```bash
PORT=5001
MONGO_URI=your_mongodb_connection_string
STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_api_secret
JWT_SECRET_KEY=your_jwt_secret_key
NODE_ENV=development
```

#### Frontend Environment (`/frontend/.env`)
```bash
VITE_STREAM_API_KEY=your_stream_api_key
```

### 3. Install Dependencies & Run

#### Backend
```bash
cd backend
npm install
npm run dev
```

#### Frontend (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

### 4. Access the Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:5001

## 📋 Setup Guide

### MongoDB Atlas Setup
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster (M0 free tier)
3. Set up database access with username/password
4. Configure network access (allow all IPs for development)
5. Get your connection string

### Stream.io Setup
1. Sign up at [GetStream.io](https://getstream.io/)
2. Create a new app for Chat & Video
3. Copy your API Key and Secret from the dashboard
4. Use the same API Key for both backend and frontend

### JWT Secret Generation
Generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🏗️ Project Structure

```
chatup/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Authentication & validation
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── lib/             # Utilities & configurations
│   │   └── server.js        # Express server setup
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Route components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # API calls & utilities
│   │   └── constants/       # App constants
│   ├── package.json
│   └── .env
└── README.md
```

## 🔧 Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🌟 Key Features in Detail

### Real-time Chat
- Powered by Stream.io for enterprise-grade messaging
- Support for text, images, and file sharing
- Channel-based conversations
- Message search and filtering

### Video Calling
- WebRTC-based video calls through Stream.io
- Screen sharing with audio
- Call quality optimization
- Recording and playback

### User Management
- User registration and authentication
- Profile customization with avatars
- Friend requests and connections
- Online presence indicators

### Language Exchange
- Native language and learning language selection
- Location-based matching
- Cultural exchange features
- Progress tracking

## 🚀 Deployment

The application is ready for deployment on platforms like:
- **Frontend**: Vercel, Netlify, or any static hosting
- **Backend**: Railway, Render, Heroku, or any Node.js hosting
- **Database**: MongoDB Atlas (already cloud-based)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Stream.io for providing excellent real-time infrastructure
- The React and Node.js communities for amazing tools
- MongoDB for reliable database services
- All contributors who help improve this project

---

**Built with ❤️ by [asadrizvi](https://github.com/asadrizvi)**
