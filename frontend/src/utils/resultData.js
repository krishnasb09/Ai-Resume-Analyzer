import {
  Award,
  BookOpen,
  BrainCircuit,
  Cloud,
  Code2,
  Container,
  Database,
  FileCheck2,
  Lightbulb,
  Rocket,
  SearchCheck,
  Target,
  TrendingUp,
} from 'lucide-react'

export const features = [
  {
    title: 'ATS Score Analysis',
    description: 'Measure resume alignment with recruiter filters and job-specific keywords.',
    icon: SearchCheck,
  },
  {
    title: 'Skill Gap Detection',
    description: 'Spot missing technologies, tools, and domain terms before applying.',
    icon: Target,
  },
  {
    title: 'Resume Improvement Suggestions',
    description: 'Turn experience into sharper bullets with clearer scope, impact, and outcomes.',
    icon: Lightbulb,
  },
  {
    title: 'Role-Based Recommendations',
    description: 'Tailor your resume for the career path and seniority level you are targeting.',
    icon: TrendingUp,
  },
]

export const jobRoles = [
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'Machine Learning Engineer',
]

export const matchedSkills = ['Python', 'React', 'Node.js', 'MongoDB', 'SQL']

export const missingSkills = ['Docker', 'AWS', 'Kubernetes', 'NLP']

export const suggestions = [
  {
    title: 'Add measurable achievements.',
    description: 'Include numbers that show scale, speed, revenue, quality, or user impact.',
    icon: Award,
  },
  {
    title: 'Include relevant technical keywords.',
    description: 'Mirror the language of the job description while keeping the resume natural.',
    icon: Code2,
  },
  {
    title: 'Improve project descriptions with impact.',
    description: 'Connect technical choices to measurable results and business outcomes.',
    icon: FileCheck2,
  },
  {
    title: 'Mention internships and certifications.',
    description: 'Surface credible experience and learning signals for ATS and recruiters.',
    icon: BookOpen,
  },
]

export const learningCards = [
  {
    title: 'Learn Docker',
    description: 'Build confidence with containers, images, and deployment-ready workflows.',
    icon: Container,
  },
  {
    title: 'Learn AWS',
    description: 'Understand cloud fundamentals, compute, storage, and managed services.',
    icon: Cloud,
  },
  {
    title: 'Learn NLP Basics',
    description: 'Study text preprocessing, embeddings, and language model foundations.',
    icon: BrainCircuit,
  },
]

export const stats = [
  { label: 'Keywords Found', value: '31', icon: Database },
  { label: 'Strong Sections', value: '7', icon: Rocket },
  { label: 'Missing Skills', value: '4', icon: Target },
]
