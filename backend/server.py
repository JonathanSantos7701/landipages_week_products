from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os

app = FastAPI(title="Launch Elite Landing Page")

@app.get("/api/health")
async def health_check():
    return {"status": "ok", "message": "Launch Elite Landing Page is running"}

@app.get("/styles.css")
async def serve_css():
    return FileResponse("/app/public/styles.css", media_type="text/css")

@app.get("/script.js")
async def serve_js():
    return FileResponse("/app/public/script.js", media_type="application/javascript")

@app.get("/")
@app.get("/{path:path}")
async def serve_landing(path: str = ""):
    if path and os.path.isfile(f"/app/public/{path}"):
        return FileResponse(f"/app/public/{path}")
    return FileResponse("/app/public/index.html", media_type="text/html")
