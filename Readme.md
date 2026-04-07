# 🚗 Car Rental Booking — Full Stack App

A full-stack Car Rental Booking application built with:

* ⚙️ **Backend:** Node.js (Express)
* 🌐 **Frontend:** React (Vite)
* 📦 **Package Manager:** npm

---

## 📁 Project Structure

```
project/
│── backend/        # Node.js API
│── frontend/       # React (Vite UI)
│── README.md
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```
git clone git@github.com:nancy787/Thrifty-UAE.git
cd project
```

---

## 🖥️ Run Backend (Node.js API)

```
cd backend

# Install dependencies
npm install

# Start server (development)
npm run dev

# OR start in production
npm start
```

👉 Backend runs at:
**http://localhost:3000**

---

## 🌐 Run Frontend (React + Vite)

```
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

👉 Frontend runs at:
**http://localhost:5173**

---

## ⚙️ Environment Variables

Create a `.env` file inside the `backend/` folder:
---

## 🧾 .gitignore (Important)

Make sure the following files/folders are ignored:

```
# Dependencies
node_modules/

# Environment files
.env

# Backend
backend/node_modules/

# Frontend
frontend/node_modules/
frontend/dist/

# Logs
*.log
```

---

## ⚡ Running Both Frontend & Backend Together (Optional)

Install `concurrently` in root:

```
npm install concurrently --save-dev
```

Update root `package.json`:

```json
"scripts": {
  "dev": "concurrently \"cd backend && npm run dev\" \"cd frontend && npm run dev\""
}
```

Run both servers:

```
npm run dev
```

---

## ❗ Common Mistakes

❌ Wrong:

```
npm install
npm run dev
cd backend
```

✅ Correct:

```
cd backend
npm install
npm run dev
```

---

## 💡 Features (You can update this)

* Car booking system
* City-based pickup & drop
* Responsive UI
* REST API integration

---

## 👩‍💻 Author

**Nancy Kumari**
<img width="3420" height="1894" alt="image" src="https://github.com/user-attachments/assets/e081ead9-f11d-4348-ba19-42074717d936" />


