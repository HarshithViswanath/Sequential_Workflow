from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from pipeline import app as pipeline

BASE = Path(__file__).parent
app = FastAPI()

class RunRequest(BaseModel):
    raw_input: str

@app.post("/api/run")
def run(req: RunRequest):
    text = req.raw_input.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Enter some text first.")
    try:
        return pipeline.invoke({"raw_input": text})
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Pipeline failed: {e}")

app.mount("/static", StaticFiles(directory=BASE / "static"), name="static")

@app.get("/")
def index():
    return FileResponse(BASE / "static" / "index.html")