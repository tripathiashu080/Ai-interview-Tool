import ResumeSummary from "./ResumeSummary";
import SkillSection from "./SkillSection";
import ListCard from "./ListCard";
import ATSKeywords from "./ATSKeywords";
import Recommendations from "./Recommendations";
import ProjectsSection from "./ProjectsSection";
import InterviewFocus from "./InterviewFocus";
import PersonalizedInterview from "./PersonalizedInterview";

export default function ResumeAnalysisResult({
  analysis,
  getScoreColor,
}) {
  return (
    <div>

      <ResumeSummary
        analysis={analysis}
        getScoreColor={getScoreColor}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">

        <SkillSection
          title="Detected Skills"
          items={analysis.skills}
          variant="green"
        />

        <SkillSection
          title="Missing / Recommended Skills"
          items={analysis.missingSkills}
          variant="yellow"
        />

      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">

        <ListCard
          title="Resume Strengths"
          items={analysis.strengths}
          variant="green"
        />

        <ListCard
          title="Areas to Improve"
          items={analysis.improvements}
          variant="yellow"
        />

      </div>

      <ATSKeywords
        keywords={analysis.atsKeywords}
      />

      <Recommendations
        recommendations={
          analysis.recommendations
        }
      />

      <ProjectsSection
        projects={analysis.projects}
      />

      <InterviewFocus
        interviewFocus={
          analysis.interviewFocus
        }
      />

      <PersonalizedInterview />

    </div>
  );
}