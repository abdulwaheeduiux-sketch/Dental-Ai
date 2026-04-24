import { useState } from "react";
import Button from "../components/Button";
import TopNavBar from "../components/TopNavBar";
import basicInfoIcon from "../assets/Icons/Basic-Info.svg";
import goalIcon from "../assets/Icons/Goal Selection.svg";
import resumeIcon from "../assets/Icons/Upload Resume.svg";
import startIcon from "../assets/Icons/Get Started.svg";
import checkIcon from "../assets/Icons/check-mark.svg";
import "./ProfileSetupGoalSelectionScreen.css";

type GoalOption = "interview-confidence" | "answer-structure" | "communication-with-patients" | "handling-clinical-scenarios";

type StepItem = {
  key: string;
  label: string;
  icon: string;
  isActive?: boolean;
};

type GoalItem = {
  key: GoalOption;
  label: string;
};

type ProfileSetupGoalSelectionScreenProps = {
  onBack?: () => void;
  onNext?: () => void;
};

const STEPS: StepItem[] = [
  { key: "basic-info", label: "Basic Info", icon: basicInfoIcon, isActive: true },
  { key: "goal-selection", label: "Goal Selection", icon: goalIcon, isActive: true },
  { key: "upload-resume", label: "Upload Resume", icon: resumeIcon },
  { key: "get-started", label: "Get Started", icon: startIcon }
];

const GOALS: GoalItem[] = [
  { key: "interview-confidence", label: "Interview Confidence" },
  { key: "answer-structure", label: "Answer Structure" },
  { key: "communication-with-patients", label: "Communication with Patients" },
  { key: "handling-clinical-scenarios", label: "Handling Clinical Scenarios" }
];

export default function ProfileSetupGoalSelectionScreen({ onBack, onNext }: ProfileSetupGoalSelectionScreenProps) {
  const [selectedGoals, setSelectedGoals] = useState<Set<GoalOption>>(new Set<GoalOption>());
  const isNextEnabled = selectedGoals.size > 0;

  const toggleGoal = (goal: GoalOption) => {
    setSelectedGoals((current) => {
      const updated = new Set(current);
      if (updated.has(goal)) {
        updated.delete(goal);
      } else {
        updated.add(goal);
      }
      return updated;
    });
  };

  return (
    <main className="profile-goal-screen">
      <TopNavBar className="profile-goal-topbar" />

      <section className="profile-goal-content">
        <div className="profile-goal-steps-card">
          {STEPS.map((step) => (
            <article key={step.key} className={`profile-goal-step ${step.isActive ? "is-active" : ""}`}>
              <span className="profile-goal-step-icon-wrap">
                <img src={step.icon} alt="" aria-hidden="true" className="profile-goal-step-icon" />
              </span>
              <div className="profile-goal-step-text">
                <p className="profile-goal-step-label">{step.label}</p>
                <span className="profile-goal-step-line" />
              </div>
            </article>
          ))}
        </div>

        <div className="profile-goal-main-card">
          <div className="profile-goal-main-content">
            <h1 className="profile-goal-title">Let&apos;s personalize your practice</h1>

            <section className="profile-goal-question-block">
              <h2 className="profile-goal-question">
                What do you want to improve? <span className="profile-goal-question-note">(Can select more then one options)</span>
              </h2>

              <div className="profile-goal-options">
                {GOALS.map((goal) => {
                  const isSelected = selectedGoals.has(goal.key);
                  return (
                    <button
                      key={goal.key}
                      type="button"
                      className={`profile-goal-option ${isSelected ? "is-selected" : ""}`}
                      onClick={() => toggleGoal(goal.key)}
                    >
                      <span className="profile-goal-option-label">{goal.label}</span>
                      <span className={`profile-goal-option-indicator ${isSelected ? "is-selected" : ""}`}>
                        {isSelected ? <img src={checkIcon} alt="" aria-hidden="true" className="profile-goal-option-check" /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="profile-goal-action-row">
            <Button className="profile-goal-back-btn" label="Back" size="lg" style="stroke" state="default" onClick={onBack} />
            <Button
              className="profile-goal-next-btn"
              label="Next"
              size="lg"
              style="fill"
              state={isNextEnabled ? "default" : "disabled"}
              onClick={isNextEnabled ? onNext : undefined}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
