from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(
    title="Jarvis AI Assistant API",
    description="Backend microservices and workers for the Jarvis AI Assistant.",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Hello from Jarvis Backend", "status": "online"}

@app.get("/health")
def health_check():
    return {"status": "ok"}
