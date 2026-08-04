import os
import shutil
from fastapi import FastAPI, Form, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

from app.services.parser import extract_text_from_resume
from app.services.ai_service import analyze_resume
from app.services.analysis import generate_analysis

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:8000',
        'http://127.0.0.1:8000',
    ],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

UPLOAD_DIR = 'uploads'
os.makedirs(UPLOAD_DIR, exist_ok=True)


@app.get('/')
def home():
    return {'message': 'AI Resume Analyzer Backend is Running!'}

@app.post('/upload')
async def upload_resume(
    file: UploadFile = File(...),
    job_description: str = Form(''),
    role: str = Form('Software Engineer'),
):
    extension = os.path.splitext(file.filename)[1].lower()
    if extension not in {'.pdf', '.docx'}:
        raise HTTPException(status_code=400, detail='Resume must be a PDF or DOCX file.')

    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, 'wb') as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        extracted_text = extract_text_from_resume(file_path)
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))

    resume_data = analyze_resume(extracted_text)
    analysis = generate_analysis(resume_data, job_description or '', role or '')

    return {
        'message': 'Resume uploaded successfully!',
        'filename': file.filename,
        'resume': resume_data,
        'analysis': analysis,
    }