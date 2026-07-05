import { BriefcaseBusiness } from 'lucide-react'
import { jobRoles } from '../utils/resultData'

function JobDescriptionForm({ role, onRoleChange, description, onDescriptionChange }) {
  return (
    <div className="grid gap-6">
      <div>
        <label className="mb-3 block text-sm font-semibold text-slate-800" htmlFor="jobDescription">
          Job Description
        </label>
        <textarea
          className="min-h-52 w-full resize-y rounded-lg border border-slate-200 bg-white px-5 py-4 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          id="jobDescription"
          onChange={(event) => onDescriptionChange(event.target.value)}
          placeholder="Paste the job description here..."
          value={description}
        />
      </div>
      <div>
        <label className="mb-3 block text-sm font-semibold text-slate-800" htmlFor="jobRole">
          Job Role
        </label>
        <div className="relative">
          <BriefcaseBusiness className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <select
            className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-4 pl-12 pr-5 font-semibold text-slate-800 shadow-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            id="jobRole"
            onChange={(event) => onRoleChange(event.target.value)}
            value={role}
          >
            {jobRoles.map((jobRole) => (
              <option key={jobRole} value={jobRole}>
                {jobRole}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default JobDescriptionForm
