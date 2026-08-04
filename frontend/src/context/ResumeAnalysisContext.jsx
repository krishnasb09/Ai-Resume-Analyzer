import { createContext, useContext } from 'react'
import { useResumeAnalysis } from '../hooks/useResumeAnalysis'

const ResumeAnalysisContext = createContext(null)

export function ResumeAnalysisProvider({ children }) {
  const contextValue = useResumeAnalysis()
  return <ResumeAnalysisContext.Provider value={contextValue}>{children}</ResumeAnalysisContext.Provider>
}

export function useResumeAnalysisContext() {
  const context = useContext(ResumeAnalysisContext)
  if (!context) {
    throw new Error('useResumeAnalysisContext must be used within a ResumeAnalysisProvider')
  }
  return context
}
