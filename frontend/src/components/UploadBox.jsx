import { FileUp, UploadCloud, X } from 'lucide-react'
import { useRef, useState } from 'react'

function UploadBox() {
  const [fileName, setFileName] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef(null)

  const setFile = (file) => {
    if (file) {
      setFileName(file.name)
    }
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    setFile(event.dataTransfer.files?.[0])
  }

  return (
    <div>
      <label className="mb-3 block text-sm font-semibold text-slate-800">Resume Upload</label>
      <button
        className={`flex w-full flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-10 text-center transition duration-300 ${
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-slate-200 bg-slate-50 hover:border-blue-300 hover:bg-blue-50/60'
        }`}
        onClick={() => inputRef.current?.click()}
        onDragEnter={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={(event) => {
          event.preventDefault()
          setIsDragging(false)
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        type="button"
      >
        <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm">
          <UploadCloud className="h-8 w-8" />
        </span>
        <span className="text-base font-bold text-slate-950">Drag and drop your resume</span>
        <span className="mt-2 text-sm text-slate-500">Upload PDF or DOCX</span>
      </button>
      <input
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="hidden"
        onChange={(event) => setFile(event.target.files?.[0])}
        ref={inputRef}
        type="file"
      />
      {fileName ? (
        <div className="mt-4 flex items-center justify-between rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
          <span className="flex min-w-0 items-center gap-2 font-semibold">
            <FileUp className="h-4 w-4 shrink-0" />
            <span className="truncate">{fileName}</span>
          </span>
          <button
            aria-label="Remove selected file"
            className="rounded-full p-1 transition hover:bg-blue-100"
            onClick={() => setFileName('')}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  )
}

export default UploadBox
