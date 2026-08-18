import Link from "next/link";
import { ArrowRight, Brain, FileText, BarChart3 } from "lucide-react";

import FadeIn from "@/components/animations/FadeIn";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <FadeIn y={-10} duration={0.4}>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 transition-transform duration-300 hover:scale-105">
                <Brain size={20} />
              </div>

              <span className="text-lg font-semibold">
                Interview
                <span className="text-blue-500">AI</span>
              </span>
            </div>
          </FadeIn>

          <FadeIn y={-10} delay={0.1} duration={0.4}>
            <Link
              href="/dashboard"
              className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-200 hover:shadow-lg hover:shadow-white/10"
            >
              Dashboard
            </Link>
          </FadeIn>
        </div>
      </nav>

      <section className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pb-24 pt-24 text-center">
        <div
          className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl animate-pulse-glow"
          aria-hidden="true"
        />

        <FadeIn y={15} duration={0.5}>
          <div className="relative mb-6 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/15">
            AI-powered interview preparation
          </div>
        </FadeIn>

        <FadeIn y={20} delay={0.1} duration={0.6}>
          <h1 className="relative max-w-4xl text-4xl font-bold leading-tight md:text-7xl">
            Prepare smarter.
            <br />
            <span className="inline-block text-blue-500 transition-transform duration-500 hover:scale-[1.02]">
              Interview better.
            </span>
          </h1>
        </FadeIn>

        <FadeIn y={20} delay={0.2} duration={0.6}>
          <p className="relative mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Practice realistic technical interviews with AI, get instant
            feedback, analyze your resume and track your interview performance.
          </p>
        </FadeIn>

        <FadeIn y={20} delay={0.3} duration={0.6}>
          <div className="relative mt-10 flex gap-4">
            <Link
              href="/dashboard"
              className="group flex items-center gap-2 rounded-xl bg-blue-600 px-3 md:px-6 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-600/20"
            >
              Start Interview
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/resume"
              className="rounded-xl border border-white/10 px-6 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/5"
            >
              Analyze Resume
            </Link>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <StaggerContainer className="grid gap-6 md:grid-cols-3" stagger={0.12}>
          <StaggerItem>
            <FeatureCard
              icon={<Brain />}
              title="AI Mock Interviews"
              description="Practice realistic technical interviews with adaptive AI follow-up questions."
            />
          </StaggerItem>

          <StaggerItem>
            <FeatureCard
              icon={<FileText />}
              title="Resume Analysis"
              description="Compare your resume against a job description and discover missing skills."
            />
          </StaggerItem>

          <StaggerItem>
            <FeatureCard
              icon={<BarChart3 />}
              title="Track Performance"
              description="Understand your strengths and weaknesses with detailed interview analytics."
            />
          </StaggerItem>
        </StaggerContainer>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div
      className="
        group
        relative
        h-full
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-white/[0.03]
        p-7
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-blue-500/30
        hover:bg-white/[0.05]
        hover:shadow-2xl
        hover:shadow-blue-950/20
      "
    >
      <div
        className="
          pointer-events-none
          absolute
          -right-16
          -top-16
          h-32
          w-32
          rounded-full
          bg-blue-500/10
          blur-3xl
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
        aria-hidden="true"
      />

      <div
        className="
          relative
          mb-5
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-xl
          bg-blue-500/10
          text-blue-500
          transition-all
          duration-500
          group-hover:scale-110
          group-hover:bg-blue-500/20
          group-hover:rotate-3
        "
      >
        {icon}
      </div>

      <h3 className="relative text-xl font-semibold">{title}</h3>

      <p className="relative mt-3 leading-7 text-slate-400">{description}</p>
    </div>
  );
}
