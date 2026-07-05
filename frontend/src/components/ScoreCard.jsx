import { motion } from 'framer-motion'

function ScoreCard({ score = 82 }) {
  const radius = 70
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-blue-900/5">
      <div className="mb-5">
        <p className="text-sm font-semibold text-blue-700">ATS Match Score</p>
        <h2 className="mt-1 text-2xl font-black text-slate-950">Resume Fit Overview</h2>
      </div>
      <div className="flex items-center justify-center">
        <div className="relative h-48 w-48">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 180 180">
            <circle cx="90" cy="90" fill="none" r={radius} stroke="#e2e8f0" strokeWidth="16" />
            <motion.circle
              animate={{ strokeDashoffset: offset }}
              cx="90"
              cy="90"
              fill="none"
              initial={{ strokeDashoffset: circumference }}
              r={radius}
              stroke="url(#scoreGradient)"
              strokeDasharray={circumference}
              strokeLinecap="round"
              strokeWidth="16"
              transition={{ duration: 1, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id="scoreGradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#9333ea" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-black text-slate-950">{score}%</span>
            <span className="mt-1 text-sm font-semibold text-slate-500">Strong match</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScoreCard
