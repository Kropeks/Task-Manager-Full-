# Task Manager API with Next.js Frontend

A full-stack Task Manager application built with Express.js, MongoDB Atlas, and Next.js featuring CRUD operations, search functionality, and status filtering.

## Features

### Backend (Express.js + MongoDB)
- ✅ Complete CRUD operations for tasks
- ✅ Task status management (pending, in-progress, completed)
- ✅ Search tasks by keyword (title/description)
- ✅ Filter tasks by status
- ✅ MongoDB Atlas integration
- ✅ RESTful API design
- ✅ Error handling and validation

### Frontend (Next.js)
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Real-time task management
- ✅ Search and filter functionality
- ✅ Task statistics dashboard
- ✅ Modal-based task creation/editing
- ✅ Status change with dropdown
- ✅ Confirmation dialogs for deletion

## Project Structure

```
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   └── taskController.js    # Task CRUD operations
│   ├── models/
│   │   └── Task.js              # Task model and validation
│   ├── routes/
│   │   └── taskRoutes.js        # API routes
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── server.js                # Express server setup
├── frontend/
│   ├── components/
│   │   ├── TaskCard.js          # Individual task display
│   │   ├── TaskForm.js          # Task creation/editing form
│   │   └── SearchAndFilter.js   # Search and filter controls
│   ├── lib/
│   │   └── api.js               # API client functions
│   ├── pages/
│   │   ├── index.js             # Main dashboard page
│   │   └── _app.js              # Next.js app wrapper
│   ├── styles/
│   │   └── globals.css          # Global styles with Tailwind
│   ├── package.json
│   ├── next.config.js
│   └── tailwind.config.js
└── README.md
```

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks (supports query parameters)
  - `?search=keyword` - Search in title/description
  - `?status=pending|in-progress|completed` - Filter by status
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Health Check
- `GET /api/health` - API health status

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account

### Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Environment variables are already configured in `.env`:
```
MONGODB_URI=mongodb+srv://taskmanage14a_db:gurengeTDR@project.pcsgsxt.mongodb.net/?retryWrites=true&w=majority&appName=PROJECT
PORT=5000
DB_NAME=taskmanager
```

3. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Install Tailwind CSS:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

4. Start the frontend development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Usage

### Creating Tasks
1. Click the "New Task" button
2. Fill in the title, description, and status
3. Click "Create Task"

### Managing Tasks
- **Edit**: Click the edit icon on any task card
- **Delete**: Click the trash icon (with confirmation)
- **Change Status**: Use the dropdown on each task card

### Search & Filter
- **Search**: Type keywords in the search bar to find tasks by title or description
- **Filter**: Use the filter dropdown to show tasks by status
- **Clear**: Click the X button to clear search/filter

### Task Statistics
View real-time statistics showing:
- Total tasks
- Pending tasks
- In-progress tasks
- Completed tasks

## Task Model

```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  status: String (pending|in-progress|completed),
  createdAt: Date,
  updatedAt: Date
}
```

## Technologies Used

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database (Atlas)
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **Next.js** - React framework
- **React** - UI library
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons

## Development

### Running in Development Mode

Backend:
```bash
npm run dev  # Uses nodemon for auto-restart
```

Frontend:
```bash
cd frontend
npm run dev  # Next.js development server
```

### Building for Production

Backend:
```bash
npm start
```

Frontend:
```bash
cd frontend
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
"# task_manager_3102" 
"# task_manager_3102" 
"# express_astral" 
"# express_astral" 
"# express_astral" 
"# express_astral" 
"# express_astral" 
"# danganronpa" 
"# danganronpa" 
"# danganronpa" 
"# express_astral" 
"# Task-Manager-Full-" 
"# Task-Manager-Full-" 
