# GenAI-Powered Personalized Learning and Career Roadmap System

🎓 **Final Year B.Tech IT Capstone Project**  
An intelligent, gamified learning experience platform (LXP) designed to help students analyze skill gaps, generate personalized AI roadmaps, resolve doubts using an AI Mentor, and track technical placement readiness.

---

## 🛠️ Technology Stack
* **Frontend**: ReactJS, React Router, Axios, Recharts, Framer Motion (Animations), TailwindCSS
* **Backend**: Spring Boot 3.x, Spring Security, JWT (JJWT), REST API MVC
* **Database**: MySQL (Production ready) & H2 (In-memory zero-configuration local developer environment)
* **GenAI Engine**: Google Gemini API (Model: Gemini 1.5 Flash)

---

## 🌟 Visual & Gamified Highlights
1. **Interactive Game Skill Tree**: Roadmap displayed as nodes. Locked modules are padlocked; unlocked modules have pulsing glows; completed modules unlock the next level and show checkmarks.
2. **Context-Aware AI Mentor**: Doubts chatbot that prepends the active roadmap focus node context so it answers questions directly without needing typing explanations.
3. **Circular Placement Gauge**: Displays readiness (0-100%) calculated based on completed roadmap modules, quiz scores, and XP points.
4. **Dynamic Radar charts**: Visualizes assessed domain skill metrics in real-time.
5. **Micro-animations**: Celebrates completions with confetti explosions and level-up indicators.

---

## 🚀 Getting Started (VS Code Local Run)

### 🔑 Default Demo Credentials
Use these credentials or click the **Quick Demo Login** buttons on the login page:

| User Type | Email | Password |
| :--- | :--- | :--- |
| **Student** | `student@example.com` | `Password@123` |
| **Admin** | `admin@example.com` | `Password@123` |

---

### 📂 1. Backend Setup (Spring Boot)
1. Open the `/backend` folder in VS Code.
2. Ensure you have **Java 17 (JDK)** installed on your system.
3. Open `src/main/resources/application.properties` and replace:
   ```properties
   gemini.api.key=YOUR_GEMINI_API_KEY
   ```
   *(Note: If you do not have an API key or are offline, the system will **automatically fall back to a local AI simulator**. This prevents crashes and guarantees a working demo!)*
4. Run the Spring Boot application using Maven or VS Code debugger:
   ```bash
   mvn spring-boot:run
   ```
   *The backend will run on **`http://localhost:8080`**. Database tables will be created and seeded automatically.*
5. To check the local database console, go to **`http://localhost:8080/h2-console`** (JDBC URL: `jdbc:h2:file:./data/learningdb`, User: `sa`, Password: `password`).

---

### 🎨 2. Frontend Setup (React)
1. Open the `/frontend` folder in VS Code.
2. Open a terminal and install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The Vite server will start on **`http://localhost:5173`** (or `5174` if port is occupied).*
4. Open your browser and go to **`http://localhost:5173`**.

---

## 🏗️ Backend System MVC Packages Architecture
* `com.example.learning.entities`: JPA Models matching your database schema tables.
* `com.example.learning.repositories`: Spring Data JPA database adapters.
* `com.example.learning.config`: Spring Security settings, CORS, and startup seeds.
* `com.example.learning.services`: Core business logic, readiness score compilers, and Gemini API query adapters.
* `com.example.learning.controllers`: REST endpoints (/api/auth, /api/roadmap, /api/quiz, /api/mentor, /api/progress, /api/admin).
