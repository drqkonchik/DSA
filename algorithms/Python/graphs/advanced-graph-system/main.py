"""
Advanced Graph Algorithms System - FastAPI Backend
=================================================

A comprehensive backend system for graph algorithm analysis, visualization,
and performance benchmarking.

Features:
- Advanced graph algorithms implementation
- Real-time performance analysis
- Interactive algorithm execution
- Complex graph generation
- Benchmarking and profiling tools
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
import uvicorn
import logging

from routers import algorithms, graphs, analysis, benchmarks
from core.config import settings
from core.logger import setup_logging

# Setup logging
setup_logging()
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager"""
    logger.info("🚀 Starting Advanced Graph Algorithms System")
    logger.info(f"🔧 Environment: {settings.ENVIRONMENT}")
    logger.info(f"🌐 API Base URL: {settings.API_V1_STR}")
    yield
    logger.info("💤 Shutting down Advanced Graph Algorithms System")

# Initialize FastAPI app
app = FastAPI(
    title="Advanced Graph Algorithms System",
    description=__doc__,
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_HOSTS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(algorithms.router, prefix=f"{settings.API_V1_STR}/algorithms", tags=["algorithms"])
app.include_router(graphs.router, prefix=f"{settings.API_V1_STR}/graphs", tags=["graphs"])
app.include_router(analysis.router, prefix=f"{settings.API_V1_STR}/analysis", tags=["analysis"])
app.include_router(benchmarks.router, prefix=f"{settings.API_V1_STR}/benchmarks", tags=["benchmarks"])

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
async def root():
    """API health check and information"""
    return {
        "message": "Advanced Graph Algorithms System API",
        "version": "1.0.0",
        "status": "active",
        "docs": "/docs",
        "features": [
            "Interactive Graph Visualization",
            "Advanced Algorithm Implementation",
            "Performance Benchmarking",
            "Real-time Analysis",
            "Complex Graph Generation"
        ]
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "graph-algorithms-api"}

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level="info"
    )