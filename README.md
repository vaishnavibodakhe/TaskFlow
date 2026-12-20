# TaskFlow – Smart Task Management System

## Project Overview

TaskFlow is a full-stack MERN application designed to help users manage their daily tasks efficiently. It provides a simple dashboard where users can create, update, delete, search, and filter tasks.

## Features

- Dashboard displaying task statistics.
- Add new tasks.
- Edit existing tasks.
- Delete tasks.
- Search tasks by title.
- Filter tasks by status.
- Set task priority (Low, Medium, High).
- Set due dates.
- Track task status (Pending, In Progress, Completed).

## Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend framework |
| Node.js | JavaScript runtime |
| Mongoose | MongoDB integration |
| Vite | Frontend development tool |
| Axios | API communication |
| Git & GitHub | Version control |

## Application Architecture

TaskFlow follows a client-server architecture.

1. **Frontend:** React.js provides the user interface and uses Axios to communicate with the backend.
2. **Backend:** Node.js and Express.js handle API requests and application logic.
3. **Database:** MongoDB stores task information, with Mongoose managing database operations.

## Project Structure

```text
TaskFlow/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
├── README.md
└── RESEARCH.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/vaishnavibodakhe/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application in your browser:

http://localhost:5173

## Testing

The following major functionalities were tested:

| Functionality | Result |
|---|---|
| Add Task | Passed |
| Edit Task | Passed |
| Delete Task | Passed |
| Search Task | Passed |
| Filter Task | Passed |
| Dashboard Counts | Passed |

## Screenshot
## Screenshots

### Dashboard
![Dashboard](docs/screenshot/dashboard1.png)

### Add Task
![Add Task](docs/screenshot/add-task.png)

### Task List
![Task List](docs/screenshot/task-list.png)

### Filter by Status
![Filter by Status](docs/screenshot/filter-pending.png)

### Search Tasks
![Search Tasks](docs/screenshot/search-tasks.png)

### Delete Task
![Delete Task](docs/screenshot/delete-confirm.png)

## AI Development Experience – Code0

Code0 VS Code Extension was used as an AI development assistant during the project.

### Development Activities

1. **Understanding Project Structure**
   - Used Code0 to understand the frontend and backend folder structure.
   - Independently checked the project files in VS Code.

2. **Understanding Backend APIs**
   - Used Code0 to understand the Express server, task routes and API flow.
   - Verified the relevant route and model files.

3. **Understanding Database Integration**
   - Used Code0 to explain how the backend connects to MongoDB using Mongoose.
   - Checked the database connection configuration.

4. **Understanding Application Execution**
   - Used Code0 to understand how to run the frontend and backend separately.
   - Independently ran the application and checked its functionality.

**Note:** Code0 was used as an assistance tool. The project functionality was tested independently, and the implementation was reviewed to understand its working.

## Future Improvements

- User authentication and authorization.
- Task reminders and notifications.
- Improved dashboard analytics.
- Enhanced responsive mobile interface.

## Author

Vaishnavi Bodakhe

## GitHub Repository

https://github.com/vaishnavibodakhe/TaskFlow
