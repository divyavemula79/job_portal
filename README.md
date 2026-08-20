# Intelligent Job Portal

A full-stack AI-powered job portal with resume parsing, job matching, and personalized recommendations. Built with React/TypeScript frontend, Python FastAPI backend, and PostgreSQL database.

## Features

- **User Authentication**: Secure JWT-based authentication with password hashing
- **User Profiles**: Complete profile management with skills, education, and experience
- **Job Search**: Advanced job search with filters (location, job type, experience level, skills)
- **Resume Upload**: Upload resumes with AI-powered parsing using OpenAI
- **AI Job Matching**: Intelligent job matching based on resume analysis
- **Personalized Recommendations**: AI-driven job recommendations
- **Application Tracking**: Track job applications with status updates
- **Saved Jobs**: Save jobs for later review
- **Admin Dashboard**: Comprehensive admin panel with analytics, user management, and job moderation

## Technology Stack

### Frontend
- React 18+ with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls
- React Query for data fetching and caching
- React Hook Form for form management
- Zod for validation

### Backend
- Python 3.11+
- FastAPI for REST API
- SQLAlchemy with async support
- Alembic for database migrations
- Pydantic for data validation
- PyJWT for JWT authentication
- Passlib for password hashing
- OpenAI API for AI features
- PostgreSQL with pgvector for vector similarity search

### DevOps
- Docker & Docker Compose
- Git for version control

## Prerequisites

Before running this project, ensure you have the following installed:

- Node.js 18+ (https://nodejs.org/)
- Python 3.11+ (https://www.python.org/downloads/)
- Docker Desktop (https://www.docker.com/products/docker-desktop/)
- Git (https://git-scm.com/downloads)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd job_portal
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# Important: Set your OPENAI_API_KEY
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

### 4. Database Setup with Docker

```bash
# From the project root
docker-compose up -d postgres

# This will start PostgreSQL with pgvector extension
```

### 5. Run Database Migrations

```bash
cd backend

# Run migrations
alembic upgrade head
```

## Running the Application

### Development Mode

**Backend:**
```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### Using Docker Compose

```bash
# From the project root
docker-compose up
```

This will start all services (PostgreSQL, Backend, Frontend) together.

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/job_portal
SECRET_KEY=your-secret-key-here-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
OPENAI_API_KEY=your-openai-api-key-here
UPLOAD_DIR=./uploads
CORS_ORIGINS=http://localhost:3000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000
```

## Project Structure

```
job_portal/
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── types/         # TypeScript types
│   │   ├── utils/         # Utility functions
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── backend/
│   ├── app/
│   │   ├── models/        # Database models
│   │   ├── schemas/       # Pydantic schemas
│   │   ├── api/           # API endpoints
│   │   ├── services/      # Business logic
│   │   ├── core/          # Core functionality
│   │   └── main.py        # FastAPI app
│   ├── alembic/           # Database migrations
│   ├── requirements.txt
│   └── alembic.ini
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Users
- `GET /api/users/me` - Get current user
- `PUT /api/users/me/profile` - Update profile
- `GET /api/users/me/skills` - Get user skills
- `POST /api/users/me/skills` - Add skill
- `GET /api/users/me/education` - Get education
- `POST /api/users/me/education` - Add education
- `GET /api/users/me/experience` - Get experience
- `POST /api/users/me/experience` - Add experience

### Jobs
- `GET /api/jobs` - List jobs with filters
- `GET /api/jobs/{id}` - Get job details
- `POST /api/jobs` - Create job
- `PUT /api/jobs/{id}` - Update job
- `DELETE /api/jobs/{id}` - Delete job

### Applications
- `GET /api/applications` - Get applications
- `POST /api/applications` - Apply for job
- `DELETE /api/applications/{id}` - Withdraw application

### Resumes
- `POST /api/resumes/upload` - Upload resume
- `GET /api/resumes/me` - Get user resumes
- `GET /api/resumes/{id}/parsed` - Get parsed resume data
- `DELETE /api/resumes/{id}` - Delete resume

### Saved Jobs
- `GET /api/saved-jobs` - Get saved jobs
- `POST /api/saved-jobs/{job_id}` - Save job
- `DELETE /api/saved-jobs/{job_id}` - Remove saved job

### Admin
- `GET /api/admin/analytics` - Get platform analytics
- `GET /api/admin/users` - List all users
- `PUT /api/admin/users/{id}/role` - Update user role
- `GET /api/admin/jobs` - List all jobs
- `PUT /api/admin/jobs/{id}/status` - Update job status
- `GET /api/admin/applications` - View all applications

## Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

### E2E Tests
```bash
cd e2e-tests
npx playwright test
```

## Deployment

The project is Docker-ready for deployment. The `docker-compose.yml` file includes all necessary services.

For production deployment:
1. Update environment variables with production values
2. Use strong secrets for JWT and database
3. Configure proper CORS origins
4. Set up proper file storage for resumes (S3, etc.)
5. Enable HTTPS
6. Set up proper monitoring and logging

## Default Admin User

To create an admin user, you can use the API or directly modify the database. The admin role has access to the admin dashboard.

## AI Features

The AI features require an OpenAI API key:
- **Resume Parsing**: Extracts structured data from resumes using GPT-4
- **Job Matching**: Matches resumes to job descriptions using embeddings
- **Recommendations**: Provides personalized job recommendations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is created as an academic final-year project. Please use it responsibly and respect the licenses of the dependencies used.

## Support

For issues and questions, please create an issue in the repository or contact the development team.

## Acknowledgments

- OpenAI for providing the AI API
- The open-source community for the amazing tools and libraries used
