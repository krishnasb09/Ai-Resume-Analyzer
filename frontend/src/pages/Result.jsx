import { motion } from 'framer-motion'
import Button from '../components/Button'
import ScoreCard from '../components/ScoreCard'
import SkillChip from '../components/SkillChip'
import SuggestionCard from '../components/SuggestionCard'
import { learningCards, matchedSkills, missingSkills, stats, suggestions } from '../utils/resultData'

function Result() {
  return (
    <main className="bg-slate-50/80 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Analysis Result</p>
            <h1 className="mt-3 text-4xl font-black tracking-normal text-slate-950 sm:text-5xl">
              Resume dashboard
            </h1>
            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
              Dummy analysis data showing match strength, aligned skills, gaps, and recommended next steps.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/analyze" variant="secondary">
              Analyze Another Resume
            </Button>
            <Button to="/">Back to Home</Button>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <ScoreCard score={82} />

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
                {matchedSkills.map((skill) => (
                  <SkillChip key={skill}>{skill}</SkillChip>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">Missing Skills</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {missingSkills.map((skill) => (
                  <SkillChip key={skill} tone="red">
                    {skill}
                  </SkillChip>
                ))}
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
