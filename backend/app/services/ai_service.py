import json
import os
import re
from dotenv import load_dotenv
from google import genai

load_dotenv()

GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
GEMINI_MODEL = os.getenv('GEMINI_MODEL', 'gemini-3.5-flash')

if not GEMINI_API_KEY:
    raise RuntimeError('GEMINI_API_KEY is not configured in the backend environment.')

client = genai.Client(api_key=GEMINI_API_KEY)


def extract_json_object(text: str) -> str:
    trimmed = text.strip()
    if trimmed.startswith('```json'):
        trimmed = trimmed.replace('```json', '').replace('```', '').strip()
    elif trimmed.startswith('```') and trimmed.endswith('```'):
        trimmed = trimmed[3:-3].strip()

    if '{' in trimmed and '}' in trimmed:
        start = trimmed.find('{')
        end = trimmed.rfind('}')
        return trimmed[start:end + 1]

    raise ValueError('Unable to extract JSON object from AI response.')


def _call_gemini(prompt: str):
    def request_model(model_name: str):
        return client.models.generate_content(
            model=model_name,
            contents=prompt,
        )

    try:
        return request_model(GEMINI_MODEL)
    except Exception as error:
        error_text = str(error).lower()
        if 'not_found' in error_text or 'no longer available' in error_text or 'unsupported model' in error_text:
            return request_model('gemini-3.5-flash')
        raise


def extract_job_data(job_description: str, role: str) -> dict:
    prompt = f"""
You are an expert career coach for software engineering and backend roles.

Extract the key technical skills from the following job description and role. Also suggest three real-world project ideas that will help a candidate build strong evidence for the role.

If the role is Software Engineer or Backend Developer, prefer backend-oriented projects. If the role is Machine Learning Engineer or Data Scientist, prefer AI or data-focused projects.

Return ONLY valid JSON in this exact format:

{{
  "jobSkills": [],
  "projectIdeas": []
}}

Role: {role}

Job Description:
{job_description}
"""

    response = _call_gemini(prompt)
    raw_text = response.text.strip()
    json_text = extract_json_object(raw_text)
    parsed = json.loads(json_text)

    if not isinstance(parsed, dict):
        raise ValueError('Parsed job data response is not a JSON object.')

    return {
        'jobSkills': parsed.get('jobSkills') if isinstance(parsed.get('jobSkills'), list) else [],
        'projectIdeas': parsed.get('projectIdeas') if isinstance(parsed.get('projectIdeas'), list) else [],
    }


def analyze_resume(resume_text):

    prompt = f"""
You are an expert ATS Resume Analyzer.

Extract the resume information.

Return ONLY valid JSON.

Schema:

{{
  "name":"",
  "email":"",
  "phone":"",
  "skills":[],
  "education":[],
  "projects":[],
  "experience":[],
  "certifications":[],
  "achievements":[],
  "github":"",
  "linkedin":""
}}

Resume:

{resume_text}
"""

    def request_model(model_name: str):
        return client.models.generate_content(
            model=model_name,
            contents=prompt,
        )

    try:
        response = request_model(GEMINI_MODEL)
    except Exception as error:
        error_text = str(error)
        if 'NOT_FOUND' in error_text or 'no longer available' in error_text.lower():
            response = request_model('gemini-3.5-flash')
        else:
            raise

    raw_text = response.text.strip()
    json_text = extract_json_object(raw_text)
    parsed = json.loads(json_text)

    if not isinstance(parsed, dict):
        raise ValueError('Parsed resume response is not a JSON object.')

    normalized = {
        'name': parsed.get('name', '') or '',
        'email': parsed.get('email', '') or '',
        'phone': parsed.get('phone', '') or '',
        'skills': parsed.get('skills') if isinstance(parsed.get('skills'), list) else [],
        'education': parsed.get('education') if isinstance(parsed.get('education'), list) else [],
        'projects': parsed.get('projects') if isinstance(parsed.get('projects'), list) else [],
        'experience': parsed.get('experience') if isinstance(parsed.get('experience'), list) else [],
        'certifications': parsed.get('certifications') if isinstance(parsed.get('certifications'), list) else [],
        'achievements': parsed.get('achievements') if isinstance(parsed.get('achievements'), list) else [],
        'github': parsed.get('github', '') or '',
        'linkedin': parsed.get('linkedin', '') or '',
    }
    return normalized