# TaskManagerPro

A comprehensive task management application built with React (TypeScript) frontend and ASP.NET Core backend.

## Features

- **User Authentication & Authorization** - JWT-based authentication with role-based access control
- **Task Management** - Create, update, and track tasks with progress monitoring
- **Project Management** - Organize tasks within projects with timeline validation
- **Progress Tracking** - Real-time progress updates with history tracking
- **Admin Dashboard** - Administrative controls and user management
- **Responsive Design** - Modern UI with dark/light theme support

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Router for navigation
- Context API for state management

### Backend
- ASP.NET Core 9.0
- Entity Framework Core with SQLite
- JWT Authentication
- RESTful API design

## Project Structure

```
TaskManagerPro/
├── taskmanagerpro.client/          # React frontend
│   ├── src/
│   │   ├── components/             # Reusable components
│   │   ├── pages/                  # Page components
│   │   ├── context/                # React contexts
│   │   ├── services/               # API services
│   │   └── types/                  # TypeScript definitions
│   └── public/                     # Static assets
└── TaskManagerPro.Server/          # ASP.NET Core backend
    ├── Controllers/                # API controllers
    ├── Models/                     # Data models
    ├── Services/                   # Business logic
    ├── Data/                       # Database context
    └── Migrations/                 # EF Core migrations
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- .NET 9.0 SDK
- Git

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/TaskManagerPro.git
cd TaskManagerPro
```

2. Install frontend dependencies
```bash
cd taskmanagerpro.client
npm install
```

3. Restore backend dependencies
```bash
cd ../TaskManagerPro.Server
dotnet restore
```

4. Run database migrations
```bash
dotnet ef database update
```

5. Start the development servers

Backend:
```bash
dotnet run
```

Frontend (in a new terminal):
```bash
cd taskmanagerpro.client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration
- `GET /api/tasks` - Get user tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `GET /api/projects` - Get user projects
- `POST /api/projects` - Create new project

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.