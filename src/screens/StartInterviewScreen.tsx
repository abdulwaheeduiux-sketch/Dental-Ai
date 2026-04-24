import { useState } from "react";
import Button from "../components/Button";
import SidebarNav from "../components/SidebarNav";
import TopNavBar from "../components/TopNavBar";
import checkGreenIcon from "../assets/Icons/Check-green.svg";
import privatePracticeIcon from "../assets/Icons/Private Practice.svg";
import publicPracticeIcon from "../assets/Icons/Public Practice.svg";
import bothPracticeIcon from "../assets/Icons/Both Public & Private.svg";
import biographyIcon from "../assets/Icons/Biography.svg";
import selfAwarenessIcon from "../assets/Icons/Self-Awareness.svg";
import clinicalKnowledgeIcon from "../assets/Icons/Clinical Knowledge.svg";
import teamworkIcon from "../assets/Icons/Teamwork.svg";
import patientComIcon from "../assets/Icons/Patient Com.svg";
import ethicsIcon from "../assets/Icons/Ethics.svg";
import randomIcon from "../assets/Icons/refresh.svg";
import ctaIcon from "../assets/Icons/star-fat.svg";
import "./StartInterviewScreen.css";

type InterviewType = "private-practice" | "public-practice" | "both-public-private";
type DurationOption = "5-10-minutes" | "10-15-minutes" | "15-20-minutes";
type QuestionLimitOption = "5-10-questions" | "10-15-questions" | "15-20-questions";
type CategoryKey =
  | "biography"
  | "self-awareness"
  | "clinical-knowledge"
  | "teamwork"
  | "patient-communication"
  | "ethics";

type StartInterviewScreenProps = {
  onContinue?: () => void;
};

type InterviewTypeCard = {
  description: string;
  icon: string;
  key: InterviewType;
  title: string;
};

type QuestionCategoryCard = {
  icon: string;
  key: CategoryKey;
  title: string;
};

const INTERVIEW_TYPES: InterviewTypeCard[] = [
  {
    key: "private-practice",
    title: "Private Practice",
    description: "Simulates a structured professional interview for private practice.",
    icon: privatePracticeIcon
  },
  {
    key: "public-practice",
    title: "Public Practice",
    description: "Simulates a structured professional interview for private practice.",
    icon: publicPracticeIcon
  },
  {
    key: "both-public-private",
    title: "Both Public & Private",
    description: "Simulates a structured professional interview for private practice.",
    icon: bothPracticeIcon
  }
];

const QUESTION_CATEGORIES: QuestionCategoryCard[] = [
  { key: "biography", title: "Biography, Motivation and Career Goals", icon: biographyIcon },
  { key: "self-awareness", title: "Self-Awareness, Reflection and Professional Growth", icon: selfAwarenessIcon },
  { key: "clinical-knowledge", title: "Clinical Knowledge & Clinical Decision-Making", icon: clinicalKnowledgeIcon },
  { key: "teamwork", title: "Teamwork, Organisation and Resilience", icon: teamworkIcon },
  { key: "patient-communication", title: "Patient Communication and Patient-Centered Care", icon: patientComIcon },
  { key: "ethics", title: "Ethics, Professionalism and Legal Awareness", icon: ethicsIcon }
];

const DURATION_OPTIONS: Array<{ key: DurationOption; label: string }> = [
  { key: "5-10-minutes", label: "5-10 minutes" },
  { key: "10-15-minutes", label: "10-15 Minutes" },
  { key: "15-20-minutes", label: "15-20 Minutes" }
];

const QUESTION_LIMIT_OPTIONS: Array<{ key: QuestionLimitOption; label: string }> = [
  { key: "5-10-questions", label: "5-10 Questions" },
  { key: "10-15-questions", label: "10-15 Questions" },
  { key: "15-20-questions", label: "15-20 Questions" }
];

export default function StartInterviewScreen({ onContinue }: StartInterviewScreenProps) {
  const [selectedInterviewType, setSelectedInterviewType] = useState<InterviewType>("public-practice");
  const [selectedCategories, setSelectedCategories] = useState<Set<CategoryKey>>(new Set());
  const [isRandomQuestionsOn, setIsRandomQuestionsOn] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState<DurationOption>("10-15-minutes");
  const [selectedQuestionsLimit, setSelectedQuestionsLimit] = useState<QuestionLimitOption>("10-15-questions");

  const toggleCategory = (key: CategoryKey) => {
    setSelectedCategories((current) => {
      const updated = new Set(current);
      if (updated.has(key)) {
        updated.delete(key);
      } else {
        updated.add(key);
      }
      return updated;
    });
  };

  return (
    <main className="start-interview-screen">
      <TopNavBar className="start-interview-top-nav" />

      <div className="start-interview-body">
        <SidebarNav className="start-interview-sidebar" variant="Dashboard" />

        <section className="start-interview-main-canvas">
          <header className="start-interview-hero">
            <h1 className="start-interview-title">Set up your interview</h1>
            <p className="start-interview-subtitle">Let&apos;s quickly set things up and help you perform your best.</p>
          </header>

          <section className="start-interview-main-card">
            <div className="start-interview-sections">
              <section className="start-interview-section">
                <header className="start-interview-section-header">
                  <span className="start-interview-section-bar" aria-hidden="true" />
                  <h2 className="start-interview-section-title">Interview Type</h2>
                </header>

                <div className="start-interview-type-grid">
                  {INTERVIEW_TYPES.map((option) => {
                    const isSelected = selectedInterviewType === option.key;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        className={`start-interview-type-card ${isSelected ? "is-selected" : ""}`}
                        onClick={() => setSelectedInterviewType(option.key)}
                      >
                        <span className={`start-interview-type-icon-wrap ${isSelected ? "is-selected" : ""}`}>
                          <img src={option.icon} alt="" aria-hidden="true" className="start-interview-type-icon" />
                        </span>
                        <span className="start-interview-type-copy">
                          <span className="start-interview-type-title">{option.title}</span>
                          <span className="start-interview-type-description">{option.description}</span>
                        </span>
                        <span className={`start-interview-card-indicator ${isSelected ? "is-selected" : ""}`} aria-hidden="true">
                          {isSelected ? <img src={checkGreenIcon} alt="" className="start-interview-card-check" /> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="start-interview-section">
                <header className="start-interview-section-header start-interview-section-header--split">
                  <div className="start-interview-section-heading-wrap">
                    <span className="start-interview-section-bar" aria-hidden="true" />
                    <h2 className="start-interview-section-title">Choose Interview Questions Categories</h2>
                  </div>

                  <button
                    type="button"
                    className="start-interview-random-toggle-wrap"
                    onClick={() => setIsRandomQuestionsOn((current) => !current)}
                  >
                    <span className="start-interview-random-toggle-label-wrap">
                      <img src={randomIcon} alt="" aria-hidden="true" className="start-interview-random-toggle-icon" />
                      <span className="start-interview-random-toggle-label">Random Questions</span>
                    </span>
                    <span className={`start-interview-random-toggle ${isRandomQuestionsOn ? "is-on" : ""}`}>
                      <span className="start-interview-random-toggle-dot" />
                    </span>
                  </button>
                </header>

                <div className="start-interview-categories-grid">
                  {QUESTION_CATEGORIES.map((option) => {
                    const isSelected = selectedCategories.has(option.key);
                    return (
                      <button
                        key={option.key}
                        type="button"
                        className={`start-interview-category-card ${isSelected ? "is-selected" : ""}`}
                        onClick={() => toggleCategory(option.key)}
                      >
                        <img src={option.icon} alt="" aria-hidden="true" className="start-interview-category-icon" />
                        <span className="start-interview-category-title">{option.title}</span>
                        {isSelected ? (
                          <span className="start-interview-card-indicator is-selected" aria-hidden="true">
                            <img src={checkGreenIcon} alt="" className="start-interview-card-check" />
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="start-interview-section">
                <header className="start-interview-section-header">
                  <span className="start-interview-section-bar" aria-hidden="true" />
                  <h2 className="start-interview-section-title">Interview Time Duration</h2>
                </header>

                <div className="start-interview-chip-row">
                  {DURATION_OPTIONS.map((option) => {
                    const isSelected = selectedDuration === option.key;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        className={`start-interview-chip ${isSelected ? "is-selected" : ""}`}
                        onClick={() => setSelectedDuration(option.key)}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="start-interview-section">
                <header className="start-interview-section-header">
                  <span className="start-interview-section-bar" aria-hidden="true" />
                  <h2 className="start-interview-section-title">Choose Questions Limit</h2>
                </header>

                <div className="start-interview-chip-row">
                  {QUESTION_LIMIT_OPTIONS.map((option) => {
                    const isSelected = selectedQuestionsLimit === option.key;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        className={`start-interview-chip ${isSelected ? "is-selected" : ""}`}
                        onClick={() => setSelectedQuestionsLimit(option.key)}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </section>

          <section className="start-interview-cta-card">
            <div className="start-interview-cta-copy-wrap">
              <span className="start-interview-cta-icon-wrap" aria-hidden="true">
                <img src={ctaIcon} alt="" className="start-interview-cta-icon" />
              </span>
              <div className="start-interview-cta-copy">
                <h3 className="start-interview-cta-title">Ready to begin?</h3>
                <p className="start-interview-cta-text">
                  Your session will be recorded for AI feedback and structural analysis. Ensure your microphone is active.
                </p>
              </div>
            </div>

            <Button
              className="start-interview-continue-btn"
              label="Continue"
              size="md"
              style="fill"
              state="default"
              onClick={onContinue}
            />
          </section>
        </section>
      </div>
    </main>
  );
}
