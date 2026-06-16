# 🗂️ Database Schema Visualizer

> **Instantly visualize your database schema as an interactive ER diagram.**  
> Import your SQL file, drag & drop tables, draw relationships, and export back to SQL — all in your browser.

<div align="center">

![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)

### 🌐 [Live Demo](https://database-schema-visualizer-five.vercel.app/) &nbsp;|&nbsp; ⚙️ [Backend API](https://database-schema-visualizer.onrender.com/)

</div>

---

## 🎥 Demo Video

https://github.com/Mr-SHAAD/Database-Schema-Visualizer/blob/main/video.mp4

---

## 🔗 Live Links

| Service | URL |
|---------|-----|
| 🌐 **Frontend (Live)** | https://database-schema-visualizer-five.vercel.app/ |
| ⚙️ **Backend API** | https://database-schema-visualizer.onrender.com/ |
| 💻 **GitHub Repo** | https://github.com/Mr-SHAAD/Database-Schema-Visualizer |

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📥 **Import SQL** | Paste `CREATE TABLE` statements or upload a `.sql` file |
| 🔄 **Auto Generate** | Instantly creates ER diagram with all relationships |
| 🖱️ **Drag & Drop** | Move tables freely on the canvas |
| ➕ **Add Tables** | Create new tables manually with custom name |
| 📝 **Add/Delete Columns** | Edit columns with name and data type |
| ✏️ **Rename Tables** | Double-click on any table header to rename |
| 🔗 **Draw Relationships** | Connect tables by dragging between connection points |
| 📤 **Export SQL** | Download your schema back as a `.sql` file |
| 🗑️ **Clear Canvas** | Reset everything and start fresh |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| **React 18** | UI Framework |
| **TypeScript** | Type Safety |
| **react-flow** | Interactive diagram canvas |
| **Vite** | Build tool & dev server |

### Backend
| Technology | Purpose |
|-----------|---------|
| **Node.js** | Runtime environment |
| **Express.js** | REST API framework |
| **MongoDB** | Database |
| **Mongoose** | MongoDB ODM |
| **dotenv** | Environment variables |

### Deployment
| Service | Purpose |
|---------|---------|
| **Vercel** | Frontend — always live, free |
| **Render** | Backend hosting |
| **MongoDB Atlas** | Cloud database |

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18+)
- MongoDB (local) or MongoDB Atlas account
- Git

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Mr-SHAAD/Database-Schema-Visualizer.git
cd Database-Schema-Visualizer
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file inside `backend/`:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/schema-visualizer
JWT_SECRET=your_secret_key_here
```

Start the backend:

```bash
node server.js
```

✅ You should see:
```
MongoDB connected
Server running on port 5001
```

---

### 3️⃣ Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

✅ Open browser and go to:
```
http://localhost:5173
```

---

## 📖 How to Use

### Option A — Import from SQL File

1. Export your schema from your database:
   - **PostgreSQL:** `pg_dump --schema-only mydb > schema.sql`
   - **MySQL:** `mysqldump --no-data mydb > schema.sql`
   - **pgAdmin / MySQL Workbench / DBeaver:** Use "Export Schema" option
2. Click **📥 Import Schema** on the homepage
3. Upload your `.sql` file or paste SQL directly
4. Click **Generate Diagram** — ER diagram appears instantly! 🎉

### Option B — Build Manually

1. Click **+ Add Table** on the left sidebar
2. Enter table name
3. Click **+ Add Column** to add columns with name and data type
4. Connect tables by dragging from one connection point to another
5. Double-click table header to rename

### Export Schema

1. Click **📤 Export SQL**
2. Your updated schema downloads as a `.sql` file

---

## 📁 Project Structure

```
Database-Schema-Visualizer/
│
├── backend/
│   ├── server.js          # Main Express server
│   ├── .env               # Environment variables (not in git)
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx        # Main React component
│   │   ├── TableNode.tsx  # Custom react-flow node
│   │   └── sqlParser.ts   # SQL parsing logic
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
├── video.mp4
└── README.md
```

---

## 🔮 Future Scope

- [ ] 🔐 User Login & Register
- [ ] 💾 Save & Load schemas per user
- [ ] 🌙 Dark mode
- [ ] 🗺️ Minimap for large schemas
- [ ] 🤖 AI-powered schema suggestions
- [ ] 📊 NoSQL (MongoDB collections) support

---

## 👨‍💻 Author

**Mohammad Shaad**  
BCA — Jamia Hamdard, New Delhi  
🔗 [GitHub](https://github.com/Mr-SHAAD) | 💼 [LinkedIn](https://linkedin.com/in/your-linkedin-here)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**⭐ If you found this useful, please star this repo!**

Made with ❤️ by Mohammad Shaad

</div>
