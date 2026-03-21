# Zerodha — Full-Stack Stock Trading Platform

# 🏗️ Project Structure
project-root/
│
├── backend/        # Node.js + Express server
├── dashboard/      # Dashboard interface (React)
├── frontend/       # Trading interface (React)

⚠️ The dashboard and frontend run as independent applications and are not directly interconnected.

🛠️ Tech Stack
Frontend: React.js
Backend: Node.js, Express.js
Database: MongoDB
Visualization: Chart libraries
API Handling: Axios

#⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

#2️⃣ Start Backend Server
cd backend
npm install
npm start
Add `.env` file with:
MONGO_URL=your_mongodb_atlas_url

Server runs at: http://localhost:3004

#3️⃣ Run Dashboard (Analytics UI)
cd dashboard
npm install
npm run dev

#4️⃣ Run Frontend (Trading UI)
cd frontend
npm install
npm run dev

#🤝 Contributing

Feel free to fork the repository and submit pull requests to improve the project.

💡 Author

Built with ❤️ using the MERN Stack.
