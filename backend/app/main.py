from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import engine, Base
from app.api import auth, users, jobs, applications, resumes, saved_jobs,admin
import app.models  # Ensures all models register with Base

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Runs automatically on application startup
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield

app = FastAPI(title="Intelligent Job Portal API", lifespan=lifespan)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(jobs.router)
app.include_router(applications.router)
app.include_router(resumes.router)
app.include_router(saved_jobs.router)
app.include_router(admin.router)


@app.get("/")
async def root():
    return {"message": "Intelligent Job Portal API", "version": "1.0.0"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
