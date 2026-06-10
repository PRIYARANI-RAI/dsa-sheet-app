# DSA Sheet Application

A full-stack MERN application designed to help students track their Data Structures & Algorithms (DSA) problem-solving journey. Users can practice problems topic-wise, monitor their progress, and access learning resources such as tutorials, coding platform links, and articles.

---

## Features

* User Registration & Login
* Topic-wise DSA Problem Sheets
* Difficulty Levels:
  * Easy
  * Medium
  * Hard
* YouTube Tutorial Links
* LeetCode & Codeforces Problem Links
* Article References for Learning
* Progress Tracking with Checkboxes
* User-Specific Progress Saving

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas

### Authentication

* JSON Web Token (JWT)
* bcrypt.js

---

## Project Structure

```bash
dsa-sheet-app/
│
├── client/        # React Frontend
├── server/        # Node.js & Express Backend
└── README.md
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/PRIYARANI-RAI/dsa-sheet-app.git
cd dsa-sheet-app
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Install Backend Dependencies

```bash
cd ../server
npm install
```

---

## Running the Application

### Start Backend Server

```bash
cd server
npm run dev
```

### Start Frontend Application

```bash
cd client
npm run dev
```

The application will be available at:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

---

## Environment Variables

Create a `.env` file inside the `server` directory and add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```