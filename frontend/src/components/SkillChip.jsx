function SkillChip({ children, tone = 'green' }) {
  const tones = {
    green: 'border-green-200 bg-green-50 text-green-700',
    red: 'border-red-200 bg-red-50 text-red-700',
    blue: 'border-blue-200 bg-blue-50 text-blue-700',
  }

  return (
    <span className={`rounded-full border px-4 py-2 text-sm font-bold shadow-sm ${tones[tone]}`}>
      {children}
    </span>
  )
}

export default SkillChip
