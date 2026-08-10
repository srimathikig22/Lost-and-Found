# 🔍 Lost & Found

A full-stack web application that helps people report, search, and reclaim lost belongings — with a built-in claim verification system so items only go back to their real owners.

## 🌟 Overview

Losing something is stressful enough without wondering if it'll ever come back. **Lost & Found** connects people who've lost items with people who've found them, and adds a layer of trust to the process: nobody gets an item back just by asking for it — they have to prove it's theirs first.

## ✨ Features

### For everyone
- Browse lost and found items with search, filter, and sort
- View full item details, including photos and location

### For logged-in users
- Report a lost item or a found item, with photo upload
- Track your own reports ("My Lost Items" / "My Found Items")
- Submit a claim on a found item with proof of ownership
- Track claim status — pending, approved, or rejected
- Once a claim is approved, unlock the finder's contact details to arrange pickup
- Review and approve/reject claims submitted on items you found

### For admins
- Dashboard with platform-wide stats (users, items, claims)
- Manage all users (view, delete)
- Manage all lost and found item listings (view, delete)
- Role-based access — separate from the regular user experience

## 🛠️ Tech Stack

**Frontend**
- React (Vite)
- React Router
- Axios

**Backend**
- Node.js + Express
- MongoDB with Mongoose
- JWT authentication
- Bcrypt for password hashing
- Multer for image uploads

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- A MongoDB database (local or MongoDB Atlas)

### 1. Clone the repository
```bash
git clone https://github.com/srimathikig22/Lost-and-Found.git
cd Lost-and-Found
```

### 2. Set up the backend
```bash
cd server
npm install
```

Create a `.env` file inside `server/` with:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start the backend:
```bash
npm run dev
```

### 3. Set up the frontend
```bash
cd ../client
npm install
npm run dev
```

The app will be running at `http://localhost:5173`.

## 🔑 Key Concepts

**Claim verification** — Every found item includes a claim question set by the finder (e.g., *"What's the brand and any marks on it?"*). Claimants must answer correctly before the finder can approve the claim and release contact details.

**Role-based access** — Users have a `role` of either `user` or `admin`. Admin-only routes are protected on both the frontend and backend.

## 🧑‍💻 Author

Built by Srimathi as a full-stack portfolio project.
