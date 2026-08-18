"use client";

import {
  CheckCircle2,
  FileText,
  Upload,
  X,
} from "lucide-react";

export default function ResumeDropzone({
  file,
  fileInputRef,
  dragActive,
  handleInputChange,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  removeFile,
  formatFileSize,
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <div className="mb-6">

        <h2 className="text-lg font-semibold">
          Upload Resume
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          PDF, DOCX or TXT up to 5 MB.
        </p>

      </div>

      {!file ? (
        <button
          type="button"
          onClick={() =>
            fileInputRef.current?.click()
          }
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex min-h-[280px] w-full flex-col items-center justify-center rounded-xl border border-dashed transition ${
            dragActive
              ? "border-blue-500 bg-blue-500/10"
              : "border-white/10 bg-slate-950 hover:border-blue-500/50 hover:bg-blue-500/[0.03]"
          }`}
        >

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
            <Upload size={28} />
          </div>

          <p className="mt-5 font-medium">
            Drop your resume here
          </p>

          <p className="mt-2 text-sm text-slate-500">
            or click to browse files
          </p>

          <span className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-xs text-slate-400">
            Choose File
          </span>

        </button>
      ) : (
        <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <FileText size={22} />
            </div>

            <div className="min-w-0 flex-1">

              <p className="truncate font-medium">
                {file.name}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {formatFileSize(file.size)}
              </p>

            </div>

            <button
              type="button"
              onClick={removeFile}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-500 hover:bg-white/5 hover:text-white"
            >
              <X size={17} />
            </button>

          </div>

          <div className="mt-5 flex items-center gap-2 text-sm text-green-400">

            <CheckCircle2 size={16} />

            Resume ready for analysis

          </div>

        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
        onChange={handleInputChange}
        className="hidden"
      />

    </section>
  );
}