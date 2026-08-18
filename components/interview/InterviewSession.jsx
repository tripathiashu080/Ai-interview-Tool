"use client";

import { useEffect, useRef, useState } from "react";

import { useRouter } from "next/navigation";

import { Brain, Sparkles, Trophy } from "lucide-react";

import Sidebar from "@/components/layout/Sidebar";

import { saveInterviewResult } from "@/lib/interviewStorage";

import useSpeechRecognition from "@/app/hooks/useSpeechRecognition";

import Evaluation from "./Evaluation";

export default function InterviewSession({
  userId,
  department,
  accountDepartment,
  role,
  experience,
  difficulty,
  topics,
  questions,
  hasResume,
  isDifferentPracticeDepartment,
  isPracticeMode,
  practiceTopic,
  questionCount,
  onExit,
}) {
  const router = useRouter();

  const {
    isSupported: isVoiceSupported,
    isListening,
    transcript,
    error: voiceError,
    startListening,
    stopListening,
    clearTranscript,
  } = useSpeechRecognition();

  const [autoEvaluateVoice, setAutoEvaluateVoice] = useState(true);

  const voiceSessionRef = useRef(false);

  const pendingVoiceEvaluationRef = useRef(false);

  const latestTranscriptRef = useRef("");

  const [questionIndex, setQuestionIndex] = useState(0);

  const [answer, setAnswer] = useState("");

  const [isFollowUp, setIsFollowUp] = useState(false);

  const [followUpQuestion, setFollowUpQuestion] = useState("");

  const [followUpAnswer, setFollowUpAnswer] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const [evaluation, setEvaluation] = useState(null);

  const [followUpEvaluation, setFollowUpEvaluation] = useState(null);

  const [evaluations, setEvaluations] = useState([]);

  const [loadingEvaluation, setLoadingEvaluation] = useState(false);

  const [error, setError] = useState("");

  const currentQuestion = questions[questionIndex];

  useEffect(() => {
    latestTranscriptRef.current = transcript;

    if (!isListening && !transcript.trim()) {
      return;
    }

    if (isFollowUp) {
      setFollowUpAnswer(transcript);
    } else {
      setAnswer(transcript);
    }
  }, [transcript, isListening, isFollowUp]);

  useEffect(() => {
    if (!pendingVoiceEvaluationRef.current || isListening) {
      return;
    }

    if (!autoEvaluateVoice || submitted || loadingEvaluation) {
      return;
    }

    const timer = setTimeout(() => {
      if (
        !pendingVoiceEvaluationRef.current ||
        submitted ||
        loadingEvaluation
      ) {
        return;
      }

      const finalAnswer = latestTranscriptRef.current.trim();

      pendingVoiceEvaluationRef.current = false;

      if (!finalAnswer) {
        return;
      }

      submitAnswer(finalAnswer);
    }, 350);

    return () => {
      clearTimeout(timer);
    };
  }, [
    transcript,
    isListening,
    autoEvaluateVoice,
    submitted,
    loadingEvaluation,
  ]);

  function handleStartVoice() {
    if (submitted || loadingEvaluation || !isVoiceSupported) {
      return;
    }

    pendingVoiceEvaluationRef.current = false;

    voiceSessionRef.current = true;

    clearTranscript();

    if (isFollowUp) {
      setFollowUpAnswer("");
    } else {
      setAnswer("");
    }

    startListening();
  }

  function handleStopVoice() {
    if (!isListening) {
      return;
    }

    voiceSessionRef.current = false;

    if (autoEvaluateVoice) {
      pendingVoiceEvaluationRef.current = true;
    }

    stopListening();
  }

  function addEvaluation(item) {
    setEvaluations((current) => [...current, item]);
  }

  async function submitAnswer(answerOverride = null) {
    pendingVoiceEvaluationRef.current = false;

    const currentAnswer =
      typeof answerOverride === "string"
        ? answerOverride
        : isFollowUp
          ? followUpAnswer
          : answer;

    if (!currentAnswer.trim()) {
      return;
    }

    if (!currentQuestion) {
      setError("No interview question available.");
      return;
    }

    const questionToEvaluate = isFollowUp
      ? followUpQuestion
      : currentQuestion.question;

    if (!questionToEvaluate?.trim()) {
      setError("No question is available for evaluation.");
      return;
    }

    try {
      setLoadingEvaluation(true);

      setError("");

      const response = await fetch("/api/evaluate-answer", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          department,
          accountDepartment,
          isDifferentPracticeDepartment,
          question: questionToEvaluate,
          answer: currentAnswer,
          role,
          experience,
          difficulty,
          topic: currentQuestion.topic,
          questionCount,
          mode: isPracticeMode ? "practice" : "interview",
          practiceTopic: isPracticeMode ? practiceTopic : null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Failed to evaluate answer.");
      }

      if (!isFollowUp) {
        const savedEvaluation = {
          ...data,

          id: `${currentQuestion.id}-main`,

          questionId: currentQuestion.id,

          question: currentQuestion.question,

          answer: currentAnswer,

          topic: currentQuestion.topic,

          isFollowUp: false,
        };

        setEvaluation(data);

        addEvaluation(savedEvaluation);

        if (
          typeof data.followUpQuestion === "string" &&
          data.followUpQuestion.trim()
        ) {
          setFollowUpQuestion(data.followUpQuestion.trim());
        } else {
          setFollowUpQuestion("");
        }

        setSubmitted(true);

        return;
      }

      const savedFollowUpEvaluation = {
        ...data,

        id: `${currentQuestion.id}-followup`,

        questionId: currentQuestion.id,

        question: followUpQuestion,

        answer: currentAnswer,

        topic: currentQuestion.topic,

        isFollowUp: true,
      };

      setFollowUpEvaluation(data);

      addEvaluation(savedFollowUpEvaluation);

      setSubmitted(true);
    } catch (error) {
      console.error("Evaluation error:", error);

      setError(error?.message || "AI evaluation failed.");
    } finally {
      setLoadingEvaluation(false);
    }
  }

  function finishInterview(extraEvaluation = null) {
    let finalEvaluations = [...evaluations];

    if (extraEvaluation) {
      const exists = finalEvaluations.some(
        (item) => String(item?.id) === String(extraEvaluation?.id),
      );

      if (!exists) {
        finalEvaluations.push(extraEvaluation);
      }
    }

    if (!finalEvaluations.length) {
      setError("No evaluated answers found.");
      return;
    }

    if (!userId) {
      setError("Your session has expired. Please login again.");

      router.push("/login");

      return;
    }

    const totalScore = finalEvaluations.reduce(
      (total, item) => total + Number(item?.score || 0),
      0,
    );

    const overallScore = Number(
      (totalScore / finalEvaluations.length).toFixed(1),
    );

    const topicMap = {};

    finalEvaluations.forEach((item) => {
      const topic = item?.topic || "General";

      if (!topicMap[topic]) {
        topicMap[topic] = [];
      }

      topicMap[topic].push(Number(item?.score || 0));
    });

    const topicScores = Object.entries(topicMap).map(([topic, scores]) => {
      const average =
        scores.reduce((sum, score) => sum + score, 0) / scores.length;

      return {
        topic,

        score: Number(average.toFixed(1)),
      };
    });

    const strongestTopics = [...topicScores]
      .filter((topic) => Number(topic.score) >= 8)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

    const weakestTopics = [...topicScores]
      .filter((topic) => Number(topic.score) < 8)
      .sort((a, b) => a.score - b.score)
      .slice(0, 2);

    const strengths = finalEvaluations.flatMap((item) =>
      Array.isArray(item?.strengths) ? item.strengths : [],
    );

    const weaknesses = finalEvaluations.flatMap((item) =>
      Array.isArray(item?.weaknesses) ? item.weaknesses : [],
    );

    const followUpQuestions = finalEvaluations.filter(
      (item) => item?.isFollowUp,
    ).length;

    const mainQuestionsAnswered = finalEvaluations.filter(
      (item) => !item?.isFollowUp,
    ).length;

    const result = {
      id: Date.now(),

      userId,

      department,

      accountDepartment,

      isDifferentPracticeDepartment,

      role,

      experience,

      difficulty,

      topics,

      mode: isPracticeMode ? "practice" : "interview",

      practiceTopic: isPracticeMode ? practiceTopic : null,

      totalQuestions: questions.length,

      mainQuestionsAnswered,

      followUpQuestions,

      totalEvaluations: finalEvaluations.length,

      overallScore,

      topicScores,

      strongestTopics,

      weakestTopics,

      strengths: strengths.slice(0, 6),

      weaknesses: weaknesses.slice(0, 6),

      evaluations: finalEvaluations,

      completedAt: new Date().toISOString(),
    };

    try {
      const saved = saveInterviewResult(result, userId);

      if (!saved) {
        setError("Failed to save interview result. Please try again.");

        return;
      }
    } catch (error) {
      console.error("Failed to save interview result:", error);

      setError("Failed to save interview result.");

      return;
    }

    router.push(`/interview/results?id=${encodeURIComponent(result.id)}`);
  }

  function nextQuestion() {
    pendingVoiceEvaluationRef.current = false;

    voiceSessionRef.current = false;

    if (isListening) {
      stopListening();
    }

    clearTranscript();

    if (!isFollowUp && evaluation && followUpQuestion) {
      setIsFollowUp(true);

      setFollowUpAnswer("");

      setFollowUpEvaluation(null);

      setSubmitted(false);

      setError("");

      return;
    }

    if (isFollowUp) {
      const isLastQuestion = questionIndex === questions.length - 1;

      if (isLastQuestion) {
        finishInterview(
          followUpEvaluation
            ? {
                ...followUpEvaluation,

                id: `${currentQuestion.id}-followup`,

                questionId: currentQuestion.id,

                question: followUpQuestion,

                answer: followUpAnswer,

                topic: currentQuestion.topic,

                isFollowUp: true,
              }
            : null,
        );

        return;
      }

      setQuestionIndex((current) => current + 1);

      resetQuestionState();

      return;
    }

    const isLastQuestion = questionIndex === questions.length - 1;

    if (isLastQuestion) {
      if (evaluation) {
        const lastEvaluation = {
          ...evaluation,

          id: `${currentQuestion.id}-main`,

          questionId: currentQuestion.id,

          question: currentQuestion.question,

          answer,

          topic: currentQuestion.topic,

          isFollowUp: false,
        };

        finishInterview(lastEvaluation);
      }

      return;
    }

    setQuestionIndex((current) => current + 1);

    resetQuestionState();
  }

  function resetQuestionState() {
    setAnswer("");

    setFollowUpAnswer("");

    setEvaluation(null);

    setFollowUpEvaluation(null);

    setFollowUpQuestion("");

    setIsFollowUp(false);

    setSubmitted(false);

    setError("");

    clearTranscript();
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="flex">
          <Sidebar />

          <main className="flex min-h-screen flex-1 items-center justify-center p-10">
            <div className="text-center">
              <Trophy className="mx-auto text-red-400" />

              <p className="mt-4 text-red-400">
                No interview questions available.
              </p>

              <button
                type="button"
                onClick={onExit}
                className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm"
              >
                Back
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const visibleEvaluation = isFollowUp ? followUpEvaluation : evaluation;

  const currentAnswer = isFollowUp ? followUpAnswer : answer;

  const isLastMainQuestion = questionIndex === questions.length - 1;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex">
        <Sidebar />

        <main className="min-w-0 flex-1 p-6 md:p-10">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">
                  {role} · {experience}
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <h1 className="text-xl font-semibold">
                    {isPracticeMode
                      ? `${practiceTopic} Practice`
                      : "AI Technical Interview"}
                  </h1>

                  {isPracticeMode && (
                    <span className="rounded-md bg-purple-500/10 px-2.5 py-1 text-xs text-purple-400">
                      Practice Mode
                    </span>
                  )}

                  {isDifferentPracticeDepartment && (
                    <span className="rounded-md bg-purple-500/10 px-2.5 py-1 text-xs text-purple-400">
                      {getDepartmentConfig(department)?.label || department}{" "}
                      Practice
                    </span>
                  )}
                </div>

                {isDifferentPracticeDepartment && (
                  <p className="mt-2 text-xs text-slate-500">
                    Account department:{" "}
                    {getDepartmentConfig(accountDepartment)?.label ||
                      accountDepartment}
                  </p>
                )}

                {hasResume && (
                  <div className="mt-2 inline-flex items-center gap-2 rounded-md bg-purple-500/10 px-2.5 py-1 text-xs text-purple-400">
                    <Sparkles size={13} />
                    Resume Personalized
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (isListening) {
                    stopListening();
                  }

                  clearTranscript();
                  onExit();
                }}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-400 hover:bg-white/5 hover:text-white"
              >
                Exit
              </button>
            </div>

            <div className="mt-8">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-400">
                  Question {questionIndex + 1} of {questions.length}
                </span>

                <span className="text-blue-400">
                  {isFollowUp
                    ? "AI Follow-up"
                    : currentQuestion.difficulty || difficulty}
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{
                    width: `${((questionIndex + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm text-blue-400">
                  <Brain size={17} />
                  {currentQuestion.topic}
                </div>

                <div className="flex items-center gap-2">
                  {currentQuestion.personalized && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-purple-500/10 px-2.5 py-1 text-xs text-purple-400">
                      <Sparkles size={12} />
                      Resume Personalized
                    </span>
                  )}

                  <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-400">
                    {currentQuestion.difficulty || difficulty}
                  </span>
                </div>
              </div>

              {isFollowUp && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-2 text-sm text-purple-400">
                  <Sparkles size={16} />
                  AI Follow-up Question
                </div>
              )}

              {currentQuestion.personalized && currentQuestion.source && (
                <p className="mt-4 text-xs text-purple-400/80">
                  AI personalized from: {currentQuestion.source}
                </p>
              )}

              <h2 className="mt-6 text-xl font-semibold leading-8">
                {isFollowUp ? followUpQuestion : currentQuestion.question}
              </h2>

              <div className="mt-8">
                <label
                  htmlFor="answer"
                  className="mb-3 block text-sm font-medium"
                >
                  {isFollowUp ? "Your follow-up answer" : "Your answer"}
                </label>

                <textarea
                  id="answer"
                  value={currentAnswer}
                  onChange={(e) => {
                    if (isFollowUp) {
                      setFollowUpAnswer(e.target.value);
                    } else {
                      setAnswer(e.target.value);
                    }
                  }}
                  placeholder={
                    isFollowUp
                      ? "Answer the follow-up question as if you were speaking to an interviewer..."
                      : "Explain your answer as if you were speaking to an interviewer..."
                  }
                  rows={10}
                  disabled={submitted || loadingEvaluation}
                  className="w-full resize-none rounded-xl border border-white/10 bg-slate-900 p-4 text-sm leading-7 text-white outline-none placeholder:text-slate-600 focus:border-blue-500 disabled:opacity-70"
                />

                {isVoiceSupported && (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {!isListening ? (
                      <button
                        type="button"
                        onClick={handleStartVoice}
                        disabled={submitted || loadingEvaluation}
                        className="flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-5 py-3 text-sm font-medium text-blue-400 transition hover:bg-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        🎤 Start Voice Answer
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleStopVoice}
                        disabled={submitted || loadingEvaluation}
                        className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                        Stop & Evaluate
                      </button>
                    )}

                    {isListening && (
                      <span className="text-sm text-red-400">Listening...</span>
                    )}

                    {!isListening && transcript && (
                      <button
                        type="button"
                        onClick={clearTranscript}
                        disabled={submitted || loadingEvaluation}
                        className="rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white disabled:opacity-50"
                      >
                        Clear Voice
                      </button>
                    )}
                  </div>
                )}

                {isVoiceSupported && (
                  <>
                    <div className="mt-3 flex items-center gap-3">
                      <input
                        id="autoEvaluateVoice"
                        type="checkbox"
                        checked={autoEvaluateVoice}
                        onChange={(e) => {
                          setAutoEvaluateVoice(e.target.checked);

                          if (!e.target.checked) {
                            pendingVoiceEvaluationRef.current = false;
                          }
                        }}
                        disabled={submitted || loadingEvaluation || isListening}
                        className="h-4 w-4 rounded border-white/20 bg-slate-900"
                      />

                      <label
                        htmlFor="autoEvaluateVoice"
                        className="cursor-pointer text-xs text-slate-400"
                      >
                        Automatically evaluate when I stop recording
                      </label>
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                      Speak your answer using your microphone. Your speech will
                      automatically appear in the answer box.
                    </p>
                  </>
                )}

                {voiceError && (
                  <div className="mt-3 rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-400">
                    {voiceError}
                  </div>
                )}
              </div>

              {error && (
                <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
                  {error}
                </div>
              )}

              {!submitted && !loadingEvaluation && (
                <button
                  type="button"
                  onClick={submitAnswer}
                  disabled={!currentAnswer.trim()}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Sparkles size={18} />

                  {isFollowUp ? "Evaluate Follow-up" : "Evaluate with AI"}
                </button>
              )}

              {(loadingEvaluation || submitted) && (
                <Evaluation
                  evaluation={visibleEvaluation}
                  loading={loadingEvaluation}
                  error={error}
                  isLast={isLastMainQuestion && isFollowUp}
                  isFollowUp={isFollowUp}
                  onNext={nextQuestion}
                />
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-md border border-white/10 px-3 py-1 text-xs text-slate-500"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
