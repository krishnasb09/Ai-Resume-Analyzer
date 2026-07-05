import { BriefcaseBusiness, Code2, Mail, MessageCircle } from 'lucide-react'

function Footer() {
  const socials = [
    { label: 'Code', icon: Code2 },
    { label: 'Profile', icon: BriefcaseBusiness },
    { label: 'Community', icon: MessageCircle },
    { label: 'Email', icon: Mail },
  ]

  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
        <p className="text-sm text-slate-500">© 2026 AI Resume Analyzer. All rights reserved.</p>
        <div className="flex items-center gap-2">
          {socials.map(({ label, icon: Icon }) => (
            <button
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              key={label}
              type="button"
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
