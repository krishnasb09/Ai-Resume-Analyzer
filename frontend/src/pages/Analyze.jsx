import { motion } from 'framer-motion'
import { useState } from 'react'
import Button from '../components/Button'
import JobDescriptionForm from '../components/JobDescriptionForm'
import UploadBox from '../components/UploadBox'
import { useAnalyzeNavigation } from '../hooks/useAnalyzeNavigation'

function Analyze() {
  const [description, setDescription] = useState('')
  const [role, setRole] = useState('Software Engineer')
  const { isAnalyzing, startAnalysis } = useAnalyzeNavigation()

  const handleSubmit = (event) => {
    event.preventDefault()
    startAnalysis()
  }

  return (
    <main className="bg-gradient-to-b from-white via-blue-50/35 to-white px-4 py-12 sm:px-6 lg:px-8">
      <motion.section
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-8 text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Analyze Resume</p>
          <h1 className="mt-3 text-4xl font-black tracking-normal text-slate-950 sm:text-5xl">
            Match your resume to the role
          </h1>
        </div>

        <form
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xl shadow-blue-900/10 sm:p-8"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-8">
            <UploadBox />
            <JobDescriptionForm
              description={description}
              onDescriptionChange={setDescription}
              onRoleChange={setRole}
              role={role}
            />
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
