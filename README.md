# 🗂️ Database Schema Visualizer

> **Instantly visualize your database schema as an interactive ER diagram.**  
> Import your SQL file, drag & drop tables, draw relationships, and export back to SQL — all in your browser.

<div align="center">

![Demo](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)

### 🔗 [Live Demo](https://your-vercel-link.vercel.app) &nbsp;|&nbsp; 🎥 [Watch Demo Video](https://youtube.com/your-video-link)

</div>

---

## 🎥 Demo

> 📺 **[Click here to watch the full demo video](https://youtube.com/your-video-link)**

![Demo GIF](https://your-demo-gif-link.gif)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📥 **Import SQL** | Paste `CREATE TABLE` statements or upload a `.sql` file |
| 🔄 **Auto Generate** | Instantly creates ER diagram with relationships |
| 🖱️ **Drag & Drop** | Move tables freely on the canvas |
| ➕ **Add Tables** | Create new tables manually with custom name |
| 📝 **Add/Delete Columns** | Edit columns with name and data type |
| ✏️ **Rename Tables** | Double-click on any table header to rename |
| 🔗 **Draw Relationships** | Connect tables by dragging between connection points |
| 📤 **Export SQL** | Download your schema back as a `.sql` file |
| 🗑️ **Clear Canvas** | Reset everything and start fresh |
| 📱 **Responsive** | Works on all screen sizes |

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
| **Vercel** | Frontend hosting |
| **Render** | Backend hosting |
| **MongoDB Atlas** | Cloud database |

---

## 🚀 Getting Started

### Prerequisites
Make sure you have installed:
- Node.js (v18+)
- MongoDB (local) or MongoDB Atlas account
- Git

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Mr-SHAAD/database-schema-visualizer.git
cd database-schema-visualizer
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/schema-visualizer
JWT_SECRET=your_secret_key_here
```

Start the backend server:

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

✅ Open your browser and go to:
```
http://localhost:5173
```

---

## 📖 How to Use

### Option A — Import from SQL File

1. Export your database schema from your database tool:
   - **PostgreSQL:** `pg_dump --schema-only mydb > schema.sql`
   - **MySQL:** `mysqldump --no-data mydb > schema.sql`
   - **pgAdmin / MySQL Workbench / DBeaver:** Use "Export Schema" option
2. Click **📥 Import Schema** button on the homepage
3. Upload your `.sql` file or paste the SQL directly
4. Click **Generate Diagram**
5. Your ER diagram appears instantly! 🎉

---

### Option B — Build Manually

1. Click **+ Add Table** on the left sidebar
2. Enter a table name
3. Click **+ Add Column** inside the table to add columns
4. Choose column name and data type (INT, VARCHAR, DECIMAL, etc.)
5. Connect tables by dragging from the dot on one table to another
6. Double-click table header to rename

---

### Export Your Schema

1. After building/editing your diagram
2. Click **📤 Export SQL** button
3. A `.sql` file will be downloaded with your `CREATE TABLE` statements

---

## 📁 Project Structure

```
database-schema-visualizer/
│
├── backend/
│   ├── server.js          # Main Express server
│   ├── .env               # Environment variables (not in git)
│   ├── package.json
│   └── node_modules/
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
└── README.md
```

---

## 🌐 Deployment

### Frontend — Vercel (Free, Always Live)

```bash
cd frontend
npm run build
npx vercel
```

### Backend — Render (Free Tier)

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. New Web Service → Connect GitHub repo
4. Set environment variables (PORT, MONGO_URI, JWT_SECRET)
5. Deploy!

---

## 🔮 Future Scope

- [ ] 🔐 User authentication (Login / Register)
- [ ] 💾 Save & load schemas (per user)
- [ ] 🌙 Dark mode
- [ ] 🗺️ Minimap for large schemas
- [ ] 🤖 AI-powered schema suggestions
- [ ] 📊 Support for NoSQL (MongoDB collections)

---

## 👨‍💻 Author

**Mohammad Shaad**  
BCA — Jamia Hamdard, New Delhi  
🔗 [GitHub](https://github.com/Mr-SHAAD) | 💼 [LinkedIn](https://linkedin.com/in/your-profile)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**⭐ If you found this useful, please give it a star!**

Made with ❤️ by Mohammad Shaad

</div>
