# 🚀 Ultimate Hackathon Starter Kit

This project is a high-performance, well-structured starter template for full-stack web applications. Designed for speed, clarity, and scalability.

## 🛠️ Tech Stack

### Frontend
- **React (Vite)**: Modern frontend library.
- **Tailwind CSS**: Utility-first styling with custom theme.
- **React Router**: Nested routing and protection.
- **Framer Motion**: Smooth, premium animations.
- **Lucide React**: Clean icons.
- **Axios**: API requests.

### Backend
- **Node/Express**: Robust API server.
- **MongoDB (Mongoose)**: Scalable database schema.
- **JWT (Cookies)**: Secure authentication.
- **Zod**: Input validation.
- **Bcrypt**: Industrial-strength password hashing.

## 📂 Folder Structure

### Frontend
```text
src/
├── components/
│   ├── layout/    # Navbar, Footer, Layout wrapper
│   └── ui/        # Reusable UI components (Buttons, Inputs, Cards)
├── pages/         # Full page views (Landing, Dashboard, Auth)
├── hooks/         # Custom React hooks
├── services/      # API communication methods (Axios instances)
├── utils/         # Helper functions and constants
└── context/       # Auth and state management
```

### Backend
```text
Backend/
├── config/        # Database and configuration
├── controllers/   # Route handlers (Business logic)
├── middleware/    # Auth and error handling
├── models/        # Database schemas
├── routes/        # API endpoints
└── utils/         # Helper such as JWT generation
```

## 🚀 Getting Started

### 1. Prerequisite
- Node.js (v18+)
- MongoDB (Running locally or MongoDB Atlas)

### 2. Backend Setup
1. `cd Backend`
2. `npm install`
3. Fill out `.env` based on `.env.example`.
4. `npm run dev`

### 3. Frontend Setup
1. `cd Frontend`
2. `npm install`
3. `npm run dev`

## 🎨 Theme Customization
Modify `Frontend/tailwind.config.js` to change primary and secondary colors.

## ✨ Features
- [x] Responsive Premium Navbar
- [x] High-converting Landing Page
- [x] Modern Form designs (Login/Signup)
- [x] Functional Dashboard layout
- [x] Robust JWT-based Auth
- [x] Clean separation of concerns

Happy Hacking! 💻🔥
