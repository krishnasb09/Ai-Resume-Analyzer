import { motion } from 'framer-motion'
import { Award, BookOpen, Code2, Database, Rocket, Target } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import ScoreCard from '../components/ScoreCard'
import SkillChip from '../components/SkillChip'
import SuggestionCard from '../components/SuggestionCard'
import { learningCards, suggestions as defaultSuggestions, stats as defaultStats } from '../utils/resultData'
import { useResumeAnalysisContext } from '../context/ResumeAnalysisContext'

const iconMap = {
  award: Award,
  code: Code2,
  book: BookOpen,
  skills: Target,
  database: Database,
  rocket: Rocket,
}

function Result() {
  const navigate = useNavigate()
  const { analysisResult } = useResumeAnalysisContext()
  const analysis = analysisResult?.analysis
  const resume = analysisResult?.resume

  const stats = analysis?.stats
    ? analysis.stats.map((item) => ({
        ...item,
        icon: iconMap[item.icon] || Database,
      }))
    : defaultStats
  const matchedSkills = analysis?.matchedSkills || []
  const missingSkills = analysis?.missingSkills || []
  const jobSkills = analysis?.jobSkills || []
  const projectSuggestions = analysis?.projectSuggestions || []
  const suggestions = analysis?.suggestions
    ? analysis.suggestions.map((suggestion) => ({
        ...suggestion,
        icon: iconMap[suggestion.icon] || Code2,
      }))
    : defaultSuggestions

  const shareResumeInfo = resume
    ? [
        { label: 'Name', value: resume.name },
        { label: 'Email', value: resume.email },
        { label: 'Phone', value: resume.phone },
      ].filter((item) => item.value)
    : []

  return (
    <main className="bg-gradient-to-br from-slate-100 via-sky-50 to-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-r from-sky-600 via-cyan-500 to-emerald-500 p-8 text-white shadow-2xl shadow-cyan-500/20"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-100">Analysis Result</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Resume dashboard</h1>
            <p className="mt-4 max-w-2xl leading-7 text-cyan-100/90">
              {analysis?.summary || 'Upload a resume to see your skills match, keyword fit, and AI-generated backend or role-specific project ideas.'}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button to="/analyze" variant="secondary" className="bg-white text-slate-900 hover:bg-slate-100">
              Analyze Another Resume
            </Button>
            <Button to="/" className="border-white/80 bg-white/10 text-white hover:bg-white/20">
              Back to Home
            </Button>
          </div>
        </motion.div>

        {shareResumeInfo.length ? (
          <section className="mb-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-slate-950">Parsed Resume Details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {shareResumeInfo.map((info) => (
                <div key={info.label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-sm uppercase tracking-wide text-slate-500">{info.label}</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">{info.value}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <ScoreCard score={analysis?.score ?? 0} />

          <div className="grid gap-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map(({ label, value, icon: Icon }) => (
                <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm" key={label}>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-3xl font-black text-slate-950">{value}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-500">{label}</p>
                </div>
              ))}
            </div>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">Skills Matched</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {matchedSkills.length ? (
                  matchedSkills.map((skill) => <SkillChip key={skill}>{skill}</SkillChip>)
                ) : (
                  <p className="text-sm text-slate-500">No matched skills found yet.</p>
                )}
              </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">Missing Skills</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {missingSkills.length ? (
                  missingSkills.map((skill) => (
                    <SkillChip key={skill} tone="red">
                      {skill}
                    </SkillChip>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">No missing skill keywords detected.</p>
                )}
              </div>
            </section>
          </div>
        </div>

        <section className="mt-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-purple-700">Resume Suggestions</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950">High-impact edits</h2>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {suggestions.map((suggestion, index) => (
              <SuggestionCard index={index} key={suggestion.title} {...suggestion} />
            ))}
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Recommended Project Ideas</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950">Build real-world experience</h2>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projectSuggestions.length ? (
              projectSuggestions.map((project, index) => (
                <div
                  key={`${project.title || project}-${index}`}
                  className="rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6 shadow-lg shadow-blue-200/40"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm">
                    <Code2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-black text-slate-950">{project.title || project}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{project.description || project}</p>
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-500">Project recommendations will appear after uploading a resume and job description.</p>
              </div>
            )}
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Recommended Learning</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">Close the biggest gaps</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {learningCards.map((card, index) => (
              <SuggestionCard index={index} key={card.title} {...card} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Result
