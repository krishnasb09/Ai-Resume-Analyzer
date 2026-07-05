import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function useAnalyzeNavigation(delay = 900) {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const navigate = useNavigate()

  const startAnalysis = () => {
    setIsAnalyzing(true)
    window.setTimeout(() => {
      navigate('/result')
    }, delay)
  }

  return { isAnalyzing, startAnalysis }
}
