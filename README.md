# The Vibe Dashboard 🚀

A production-quality full-stack application demonstrating clean MVC architecture, mock API implementation, and a premium Glassmorphism UI.

## 🏗️ Architecture Explanation

### Backend (MVC Modular - Mock API)

The backend is built with **Node.js** and **Express.js**, following a strict modular architecture, now using a **Mock Data Service**:

- **Services**: Contains business logic, query building, and searching/pagination logic using a local array.
- **Controllers**: Handles request/response and high-level flow.
- **Routes**: Defines the API endpoints.
- **Middleware**: Centralized error handling and async error wrapping.

### Frontend (Next.js + TS)

The frontend uses the **Next.js App Router** with a focus on visual excellence:

- **Tailwind CSS v4**: Utilizes the latest utility-first CSS features for custom themes.
- **Glassmorphism**: Custom CSS layers for frosted glass effects, subtle borders, and smooth animations.
- **Clean State Management**: Encapsulated data fetching logic in a custom `useItems` hook.
- **Responsive Design**: Mobile-first architecture using Tailwind's layout utilities.

## 🍃 Mock Data Layer

- **No Database Required**: The application now runs with a pre-seeded local array of items.
- **Efficient Logic**: Implements regex-style search and pagination over the local dataset to ensure a realistic API experience.

## 🚀 How to Run

### 1. Backend Setup

```bash
cd backend
npm install
npm run dev   # Start development server
```

### 2. Frontend Setup

```bash
cd frontend
npm install
# Set NEXT_PUBLIC_API_URL=http://localhost:5000/api in .env.local (optional, defaults to local)
npm run dev
```

## 🛠️ Environment Variables

### Backend (`backend/.env`)

- `PORT`: Server port (default: 5000).
- `NODE_ENV`: development / production.

### Frontend (`frontend/.env.local`)

- `NEXT_PUBLIC_API_URL`: Backend API base URL.

## ✨ Design Decisions

- **Dark Theme**: A deep, sophisticated palette using OKLCH colors.
- **Frosted Glass**: Used `backdrop-blur-md` and low-opacity backgrounds to create depth.
- **Typography**: Clean, bold headings with spacious layouts.
- **Micro-interactions**: Subtle scale and shadow effects on hover using Framer Motion.

- **Database Integration**: Adding MongoDB or PostgreSQL for persistent storage.
- **Authentication**: JWT-based login for managing items.
- **Real-time Updates**: Socket.io integration for instant dashboard updates.
- **Advanced Filtering**: Date ranges and multi-category selection.
