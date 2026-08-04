import { motion } from 'framer-motion'
import { Code2 } from 'lucide-react'

function SuggestionCard({ title, description, icon: Icon, index = 0 }) {
  const IconComponent = Icon || Code2

  return (
    <motion.article
      className="rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-cyan-50 p-6 shadow-lg shadow-cyan-200/40 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      viewport={{ once: true }}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-100 to-emerald-100 text-sky-700 shadow-sm">
        {IconComponent ? <IconComponent className="h-6 w-6" /> : null}
      </div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </motion.article>
  )
}

export default SuggestionCard
