from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os

app = FastAPI(title="Launch Elite Landing Page")

# Serve static files
app.mount("/static", StaticFiles(directory="/app/public"), name="static")

@app.get("/api/health")
async def health_check():
    return {"status": "ok", "message": "Launch Elite Landing Page is running"}

@app.get("/{path:path}")
async def serve_landing(path: str = ""):
    file_path = f"/app/public/{path}" if path else "/app/public/index.html"
    
    if os.path.isfile(file_path):
        return FileResponse(file_path)
    
    return FileResponse("/app/public/index.html")
