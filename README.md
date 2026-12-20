\# TaskFlow – Smart Task Management System



\## Project Overview

TaskFlow is a full-stack MERN application designed to manage daily tasks efficiently. Users can create, update, delete, search and filter tasks through a simple dashboard.



\## Features

\- Dashboard displaying task statistics.

\- Add new tasks.

\- Edit existing tasks.

\- Delete tasks.

\- Search tasks by title.

\- Filter tasks by status.

\- Set task priority (Low, Medium, High).

\- Set due dates.

\- Track task status (Pending, In Progress, Completed).



\## Technology Stack



| Technology | Purpose |

|---|---|

| MongoDB | Database |

| Express.js | Backend framework |

| React.js | Frontend framework |

| Node.js | JavaScript runtime |

| Mongoose | MongoDB integration |

| Vite | Frontend development tool |

| Axios | API communication |

| Git \& GitHub | Version control |



\## Project Structure



```text

TaskFlow/

├── backend/

│   ├── models/

│   ├── routes/

│   ├── server.js

│   └── package.json

│

├── frontend/

│   ├── public/

│   ├── src/

│   │   ├── App.jsx

│   │   ├── App.css

│   │   └── main.jsx

│   └── package.json

│

└── README.md

```



\## Installation and Setup



\### 1. Clone the Repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd TaskFlow

```



\### 2. Backend Setup



```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

```



Start the backend:



```bash

npm run dev

```



\### 3. Frontend Setup



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the application:



http://localhost:5173



\## Testing



The following functionalities were tested successfully:



1\. Add Task – Passed

2\. Edit Task – Passed

3\. Delete Task – Passed

4\. Search Task – Passed

5\. Filter Task – Passed

6\. Dashboard Counts – Passed



\## Future Improvements



\- User authentication and authorization.

\- Task reminders and notifications.

\- Improved dashboard analytics.

\- Responsive mobile interface.



\## Author



Vaishnavi Bodakhe



\## Project Name



TaskFlow – Smart Task Management System

