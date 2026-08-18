"use client";

import useSpeechRecognition from "@/app/hooks/useSpeechRecognition";


export default function VoiceRecorder() {
  const {
    isSupported,
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    clearTranscript,
  } = useSpeechRecognition();

  if (!isSupported) {
    return (
      <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
        Speech recognition is not supported in this browser.
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-xl border border-slate-700 bg-slate-900 p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">
          Voice Answer
        </h3>

        {isListening && (
          <span className="flex items-center gap-2 text-sm text-red-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
            Listening...
          </span>
        )}
      </div>

      <div className="min-h-[120px] rounded-lg border border-slate-700 bg-slate-950 p-4">
        {transcript ? (
          <p className="whitespace-pre-wrap text-sm leading-6 text-slate-200">
            {transcript}
          </p>
        ) : (
          <p className="text-sm text-slate-500">
            Your spoken answer will appear here...
          </p>
        )}
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        {!isListening ? (
          <button
            type="button"
            onClick={startListening}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            🎤 Start Recording
          </button>
        ) : (
          <button
            type="button"
            onClick={stopListening}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-500"
          >
            ⏹ Stop Recording
          </button>
        )}

        <button
          type="button"
          onClick={clearTranscript}
          disabled={!transcript}
          className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear
        </button>
      </div>
    </div>
  );
}