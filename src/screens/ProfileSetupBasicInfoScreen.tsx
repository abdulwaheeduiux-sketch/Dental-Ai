import { useState } from "react";
import Button from "../components/Button";
import TopNavBar from "../components/TopNavBar";
import basicInfoIcon from "../assets/Icons/Basic-Info.svg";
import goalIcon from "../assets/Icons/Goal Selection.svg";
import resumeIcon from "../assets/Icons/Upload Resume.svg";
import startIcon from "../assets/Icons/Get Started.svg";
import finalYearIcon from "../assets/Icons/Final Year Student Icon.svg";
import recentGraduateIcon from "../assets/Icons/Recent Graduate Icon.svg";
import practicingDentistIcon from "../assets/Icons/Practicing Dentist Icon.svg";
import checkIcon from "../assets/Icons/check-mark.svg";
import "./ProfileSetupBasicInfoScreen.css";

type EducationOption = "final-year-student" | "recent-graduate" | "practicing-dentist";

type StepItem = {
  key: string;
  label: string;
  icon: string;
  isActive?: boolean;
};

const STEPS: StepItem[] = [
  { key: "basic-info", label: "Basic Info", icon: basicInfoIcon, isActive: true },
  { key: "goal-selection", label: "Goal Selection", icon: goalIcon },
  { key: "upload-resume", label: "Upload Resume", icon: resumeIcon },
  { key: "get-started", label: "Get Started", icon: startIcon }
];

const OPTIONS: Array<{ key: EducationOption; label: string; icon: string }> = [
  { key: "final-year-student", label: "Final Year Student", icon: finalYearIcon },
  { key: "recent-graduate", label: "Recent Graduate", icon: recentGraduateIcon },
  { key: "practicing-dentist", label: "Practicing Dentist", icon: practicingDentistIcon }
];

type ProfileSetupBasicInfoScreenProps = {
  onContinue?: () => void;
};

export default function ProfileSetupBasicInfoScreen({ onContinue }: ProfileSetupBasicInfoScreenProps) {
  const [selectedOption, setSelectedOption] = useState<EducationOption | null>(null);
  const isContinueEnabled = selectedOption !== null;

  return (
    <main className="profile-setup-screen">
      <TopNavBar className="profile-setup-topbar" />

      <section className="profile-setup-content">
        <div className="profile-setup-steps-card">
          {STEPS.map((step) => (
            <article key={step.key} className={`profile-setup-step ${step.isActive ? "is-active" : ""}`}>
              <span className="profile-setup-step-icon-wrap">
                <img src={step.icon} alt="" aria-hidden="true" className="profile-setup-step-icon" />
              </span>
              <div className="profile-setup-step-text">
                <p className="profile-setup-step-label">{step.label}</p>
                <span className="profile-setup-step-line" />
              </div>
            </article>
          ))}
        </div>

        <div className="profile-setup-main-card">
          <div className="profile-setup-main-content">
            <h1 className="profile-setup-title">Welcome! Dr Sarah,</h1>

            <section className="profile-setup-question-block">
              <h2 className="profile-setup-question">What is your education status?</h2>

              <div className="profile-setup-options">
                {OPTIONS.map((option) => {
                  const isSelected = selectedOption === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      className={`profile-setup-option ${isSelected ? "is-selected" : ""}`}
                      onClick={() => setSelectedOption(option.key)}
                    >
                      <img src={option.icon} alt="" aria-hidden="true" className="profile-setup-option-icon" />
                      <span className="profile-setup-option-label">{option.label}</span>
                      <span className={`profile-setup-option-indicator ${isSelected ? "is-selected" : ""}`}>
                        {isSelected ? <img src={checkIcon} alt="" aria-hidden="true" className="profile-setup-option-check" /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="profile-setup-action-row">
            <span className="profile-setup-action-spacer" aria-hidden="true" />
            <Button
              className="profile-setup-continue-btn"
              label="Continue"
              size="lg"
              style="fill"
              state={isContinueEnabled ? "default" : "disabled"}
              onClick={isContinueEnabled ? onContinue : undefined}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
