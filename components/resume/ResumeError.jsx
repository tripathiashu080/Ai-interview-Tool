"use client";

import {
  AlertCircle,
  X,
} from "lucide-react";

export default function ResumeError({
  error,
  onClose,
}) {
  if (!error) {
    return null;
  }

  return (
    <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">

      <AlertCircle
        size={18}
        className="mt-0.5 shrink-0"
      />

      <div className="flex-1">
        {error}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="text-red-400 hover:text-white"
      >
        <X size={16} />
      </button>

    </div>
  );
}