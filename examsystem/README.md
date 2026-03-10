# Exam Management System

A full-stack exam management application with separated backend and frontend.

## Project Structure

```
examsystem/
├── backend/          # Spring Boot REST API
│   ├── src/
│   ├── pom.xml
│   └── README.md
│
└── frontend/         # HTML/CSS/JavaScript UI
    ├── index.html
    ├── script.js
    └── README.md
```

## Quick Start

### 1. Start the Backend
```bash
cd backend
./mvnw spring-boot:run
```
Backend runs on: **http://localhost:8080**

### 2. Start the Frontend
```bash
cd frontend
# Use any of these methods:
# - VS Code Live Server extension
# - python -m http.server 3000
# - npx http-server -p 3000
```
Frontend accessible at: **http://localhost:3000** (or 5500 with Live Server)

### 3. Access the Application
Open your browser and navigate to the frontend URL. The frontend will automatically connect to the backend API.

## Architecture

- **Backend**: Spring Boot 4.0.3 with Java 21
  - REST API with JSON responses
  - MySQL database for persistence
  - CORS enabled for frontend integration
  
- **Frontend**: Vanilla JavaScript
  - Single Page Application (SPA)
  - Responsive design
  - Real-time updates

## Database Setup

Make sure MySQL is running and create the database:
```sql
CREATE DATABASE examdb;
```

Update credentials in `backend/src/main/resources/application.properties` if needed.

## Integration

The frontend and backend communicate via REST API:
- Frontend makes HTTP requests to `http://localhost:8080/exams`
- Backend handles CRUD operations and returns JSON responses
- CORS is configured to allow cross-origin requests

## Development

- Backend changes require rebuilding/restarting the Spring Boot application
- Frontend changes are immediately visible (refresh browser)
