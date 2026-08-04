import re
from app.services.ai_service import extract_job_data

STOP_WORDS = {
    'and', 'or', 'the', 'for', 'with', 'that', 'this', 'are', 'was', 'were', 'have',
    'has', 'had', 'a', 'an', 'in', 'on', 'of', 'to', 'from', 'by', 'as', 'at',
    'is', 'be', 'been', 'using', 'use', 'experience', 'role', 'engineer', 'developer',
    'software', 'position', 'location', 'job', 'requirements', 'responsibilities',
    'company', 'team', 'work', 'will', 'preferred', 'strong', 'skills', 'ability',
    'good', 'understanding', 'knowledge', 'including', 'etc', 'etcetera', 'tamil', 'nadu',
}


def normalize_text(text: str) -> str:
    return re.sub(r'[^a-z0-9]+', ' ', text.lower()).strip()


def build_skill_set(skills: list[str]) -> set[str]:
    return {normalize_text(skill) for skill in (skills or []) if skill}


def filter_job_skills(job_skills: list[str]) -> list[str]:
    filtered = []
    for skill in job_skills or []:
        normalized = normalize_text(skill)
        if not normalized:
            continue
        if any(word in STOP_WORDS for word in normalized.split()):
            continue
        if len(normalized.split()) > 4:
            continue
        filtered.append(skill)
    return list(dict.fromkeys(filtered))


def generate_analysis(resume_data: dict, job_description: str, role: str) -> dict:
    resume_skills = resume_data.get('skills') or []
    resume_skill_set = build_skill_set(resume_skills)

    job_data = extract_job_data(job_description or '', role or '')
    job_skills = filter_job_skills(job_data.get('jobSkills') or [])
    project_suggestions = job_data.get('projectIdeas') or []

    matched_skills = [skill for skill in resume_skills if normalize_text(skill) in {normalize_text(j) for j in job_skills}]
    matched_skills = list(dict.fromkeys(matched_skills))

    missing_skills = [skill for skill in job_skills if normalize_text(skill) not in resume_skill_set]
    missing_skills = missing_skills[:8]

    score = 50
    if job_skills:
        score = int(40 + (len(matched_skills) / max(1, len(job_skills))) * 60)
    score = max(0, min(100, score))

    section_count = sum(bool(resume_data.get(field)) for field in ['education', 'experience', 'projects', 'certifications', 'achievements', 'skills'])
    suggestions = []

    if not resume_skills:
        suggestions.append({
            'title': 'Add a strong skills section.',
            'description': 'List your most relevant technical skills clearly so ATS and recruiters can find them.',
            'icon': 'skills',
        })
    if missing_skills:
        suggestions.append({
            'title': 'Include missing technical skills.',
            'description': 'Add the most relevant role-specific skills to improve your ATS match.',
            'icon': 'code',
        })
    if not resume_data.get('experience'):
        suggestions.append({
            'title': 'Add measurable experience bullets.',
            'description': 'Describe what you built, how you improved it, and the impact in numbers.',
            'icon': 'award',
        })
    if len(suggestions) < 4:
        suggestions.append({
            'title': 'Highlight certifications and projects.',
            'description': 'Showcase relevant certificates and project outcomes aligned to the role.',
            'icon': 'book',
        })

    stats = [
        {'label': 'Matched Skills', 'value': str(len(matched_skills)), 'icon': 'database'},
        {'label': 'Strong Sections', 'value': str(section_count), 'icon': 'rocket'},
        {'label': 'Missing Skills', 'value': str(len(missing_skills)), 'icon': 'target'},
    ]

    return {
        'role': role,
        'score': score,
        'matchedSkills': matched_skills,
        'missingSkills': missing_skills,
        'stats': stats,
        'suggestions': suggestions,
        'summary': f"Extracted {len(job_skills)} role-specific skills and matched {len(matched_skills)} from your resume.",
        'jobSkills': job_skills,
        'projectSuggestions': project_suggestions,
    }
