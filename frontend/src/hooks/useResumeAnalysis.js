import { useState } from 'react'

export function useResumeAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState(null)
  const [error, setError] = useState(null)

  const analyzeResume = async ({ file, jobDescription, role }) => {
    if (!file) {
      setError('Please upload a resume file.')
      return null
    }

    const formData = new FormData()
    formData.append('file', file)
    formData.append('job_description', jobDescription)
    formData.append('role', role)

    setError(null)
    setIsAnalyzing(true)

    try {
      const response = await fetch('http://localhost:8000/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.detail || 'Failed to analyze resume.')
      }

      setAnalysisResult(data)
      return data
    } catch (fetchError) {
      setError(fetchError.message)
      return null
    } finally {
      setIsAnalyzing(false)
    }
  }

  return { isAnalyzing, analysisResult, error, analyzeResume, setAnalysisResult }
}
