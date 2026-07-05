import { motion } from 'framer-motion'
import { BrainCircuit, CheckCircle2, FileText, Sparkles, Target } from 'lucide-react'
import Button from './Button'

function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <Sparkles className="h-4 w-4" />
            Smarter resume screening
          </div>
          <h1 className="text-5xl font-black tracking-normal text-slate-950 sm:text-6xl lg:text-7xl">
            AI Resume Analyzer
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Analyze your resume against job descriptions, improve your ATS score, and identify missing skills.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" to="/analyze">
              Get Started
            </Button>
            <Button size="lg" to="/result" variant="secondary">
              View Demo Result
            </Button>
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative mx-auto w-full max-w-xl"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        >
          <div className="relative rounded-lg border border-slate-200 bg-white p-4 shadow-2xl shadow-blue-900/10">
            <div className="rounded-lg bg-slate-950 p-4 text-white">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-300" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">ATS Scan</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-[1fr_0.72fr]">
                <div className="rounded-lg bg-white p-5 text-slate-950">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="rounded-lg bg-blue-50 p-3 text-blue-700">
                      <FileText className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Resume.pdf</p>
                      <p className="text-xs text-slate-500">Scanned in 4.2s</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-3 rounded-full bg-slate-100">
                      <motion.div
                        animate={{ width: '82%' }}
                        className="h-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                        initial={{ width: '18%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold text-slate-600">
                      <span className="rounded-lg bg-green-50 py-2 text-green-700">Skills</span>
                      <span className="rounded-lg bg-blue-50 py-2 text-blue-700">Impact</span>
                      <span className="rounded-lg bg-purple-50 py-2 text-purple-700">Fit</span>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4">
                  <div className="rounded-lg bg-blue-500 p-4">
                    <Target className="mb-5 h-8 w-8" />
                    <p className="text-4xl font-black">82%</p>
                    <p className="text-sm text-blue-50">Match score</p>
                  </div>
                  <div className="rounded-lg bg-purple-500 p-4">
                    <BrainCircuit className="mb-5 h-8 w-8" />
                    <p className="text-sm font-bold">AI keyword map</p>
                    <p className="mt-2 text-xs text-purple-50">React, SQL, APIs, analytics</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {['Readable format', 'Strong verbs', 'Role aligned'].map((item) => (
                  <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-3 text-sm" key={item}>
                    <CheckCircle2 className="h-4 w-4 text-green-300" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
