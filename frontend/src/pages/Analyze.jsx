import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import JobDescriptionForm from '../components/JobDescriptionForm'
import UploadBox from '../components/UploadBox'
import { useResumeAnalysisContext } from '../context/ResumeAnalysisContext'

function Analyze() {
  const [description, setDescription] = useState('')
  const [role, setRole] = useState('Software Engineer')
  const [file, setFile] = useState(null)
  const { isAnalyzing, error, analyzeResume } = useResumeAnalysisContext()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    const result = await analyzeResume({ file, jobDescription: description, role })
    if (result) {
      navigate('/result')
    }
  }

  return (
    <main className="bg-gradient-to-br from-slate-100 via-cyan-50 to-white px-4 py-12 sm:px-6 lg:px-8">
      <motion.section
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-10 rounded-[2rem] bg-gradient-to-r from-sky-600 via-cyan-500 to-emerald-500 p-10 text-white shadow-2xl shadow-cyan-300/40">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-100">Analyze Resume</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Match your resume to the right engineering role</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-cyan-100/90">
            Upload your resume, paste the job description, and let the AI identify the best matching skills, role fit, and backend or software engineering project recommendations.
          </p>
        </div>

        <form
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-blue-900/10"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-8">
            <UploadBox file={file} onFileChange={setFile} />
            <JobDescriptionForm
              description={description}
              onDescriptionChange={setDescription}
              onRoleChange={setRole}
              role={role}
            />
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <Button className="w-full" loading={isAnalyzing} size="lg" type="submit">
              {isAnalyzing ? 'Analyzing Resume' : 'Analyze Resume'}
            </Button>
          </div>
        </form>
      </motion.section>
    </main>
  )
}

export default Analyze
