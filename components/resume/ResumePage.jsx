"use client";

import { useEffect, useRef, useState } from "react";

import Sidebar from "@/components/layout/Sidebar";

import ResumeHeader from "./ResumeHeader";
import ResumeError from "./ResumeError";
import ResumeUploadSection from "./ResumeUploadSection";
import ResumeAnalysisResult from "./ResumeAnalysisResult";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const EMPTY_ANALYSIS = {
  overallScore: 0,
  summary: "",
  candidateName: "",
  currentRole: "",
  experience: "",

  skills: [],
  missingSkills: [],

  strengths: [],
  improvements: [],

  atsKeywords: [],
  recommendations: [],

  projects: [],

  interviewFocus: {
    skillsToQuestion: [],
    projectsToQuestion: [],
    experienceAreas: [],
    potentialWeakAreas: [],
    recommendedTopics: [],
  },
};

export default function ResumePage() {
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");

  const [analysis, setAnalysis] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("resumeAnalysis");

      if (!stored) {
        return;
      }

      const parsed = JSON.parse(stored);

      setAnalysis(parsed);

      if (parsed?.fileName) {
        setFile({
          name: parsed.fileName,
          size: parsed.fileSize || 0,
          type: parsed.fileType || "application/pdf",
          saved: true,
        });
      }
    } catch (error) {
      console.error("Failed to load resume analysis:", error);
    }
  }, []);

  function validateFile(selectedFile) {
    if (!selectedFile) {
      return "Please select a resume file.";
    }

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];

    const allowedExtensions = [".pdf", ".docx", ".txt"];

    const lowerName = selectedFile.name.toLowerCase();

    const validType =
      allowedTypes.includes(selectedFile.type) ||
      allowedExtensions.some((extension) => lowerName.endsWith(extension));

    if (!validType) {
      return "Please upload a PDF, DOCX or TXT resume.";
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      return "Resume must be smaller than 5 MB.";
    }

    return "";
  }

  function handleFileSelect(selectedFile) {
    const validationError = validateFile(selectedFile);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setFile(selectedFile);
  }

  function handleInputChange(event) {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  }

  function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();

    setDragActive(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();

    setDragActive(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();

    setDragActive(false);

    const droppedFile = event.dataTransfer.files?.[0];

    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  }

  function removeFile() {
    setFile(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleAnalyzeResume() {
    if (!file) {
      setError("Please upload your resume first.");
      return;
    }

    if (file.saved) {
      setError("Please upload the resume again to run a new analysis.");

      return;
    }

    try {
      setLoading(true);
      setError("");

      const formData = new FormData();

      formData.append("resume", file);

      if (jobDescription.trim()) {
        formData.append("jobDescription", jobDescription.trim());
      }

      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Failed to analyze resume.");
      }

      if (!data?.analysis) {
        throw new Error("AI returned an empty resume analysis.");
      }

      const finalAnalysis = {
        ...EMPTY_ANALYSIS,
        ...data.analysis,

        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,

        analyzedAt: new Date().toISOString(),
      };

      localStorage.setItem("resumeAnalysis", JSON.stringify(finalAnalysis));

      setAnalysis(finalAnalysis);

      window.dispatchEvent(new Event("resumeAnalysisUpdated"));
    } catch (error) {
      console.error("Resume analysis error:", error);

      setError(error?.message || "Failed to analyze resume.");
    } finally {
      setLoading(false);
    }
  }

  function clearAnalysis() {
    const confirmed = window.confirm("Remove your saved resume analysis?");

    if (!confirmed) {
      return;
    }

    localStorage.removeItem("resumeAnalysis");

    setAnalysis(null);
    setFile(null);
    setJobDescription("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    window.dispatchEvent(new Event("resumeAnalysisUpdated"));
  }

  function formatFileSize(size) {
    if (!size) {
      return "Unknown size";
    }

    if (size < 1024) {
      return `${size} B`;
    }

    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  }

  function getScoreColor(score) {
    if (score >= 80) {
      return "text-green-400";
    }

    if (score >= 60) {
      return "text-yellow-400";
    }

    return "text-red-400";
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex">
        <Sidebar />

        <main className="min-w-0 flex-1 md:p-10">
          <div className="mx-auto">
            <ResumeHeader
              hasAnalysis={Boolean(analysis)}
              onClearAnalysis={clearAnalysis}
            />

            <ResumeError error={error} onClose={() => setError("")} />

            {!analysis && (
              <>
                <ResumeUploadSection
                  file={file}
                  fileInputRef={fileInputRef}
                  jobDescription={jobDescription}
                  setJobDescription={setJobDescription}
                  dragActive={dragActive}
                  handleInputChange={handleInputChange}
                  handleDragOver={handleDragOver}
                  handleDragLeave={handleDragLeave}
                  handleDrop={handleDrop}
                  removeFile={removeFile}
                  formatFileSize={formatFileSize}
                />

                <div className="mt-6">
                  <button
                    type="button"
                    disabled={!file || loading}
                    onClick={handleAnalyzeResume}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-medium transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <span className="animate-spin">⟳</span>
                        Analyzing Resume...
                      </>
                    ) : (
                      <>
                        <span>✦</span>
                        Analyze Resume
                      </>
                    )}
                  </button>

                  {loading && (
                    <p className="mt-3 text-center text-xs text-slate-500">
                      AI is reviewing your resume. This can take a few seconds.
                    </p>
                  )}
                </div>
              </>
            )}

            {analysis && (
              <ResumeAnalysisResult
                analysis={analysis}
                getScoreColor={getScoreColor}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
