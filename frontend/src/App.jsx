import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Analyze from './pages/Analyze'
import Result from './pages/Result'
import { ResumeAnalysisProvider } from './context/ResumeAnalysisContext'

function App() {
  return (
    <ResumeAnalysisProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-white text-slate-950">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/result" element={<Result />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </ResumeAnalysisProvider>
  )
}

export default App
