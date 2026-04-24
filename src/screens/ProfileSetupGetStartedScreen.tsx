import { useState } from "react";
import type { KeyboardEvent } from "react";
import Button from "../components/Button";
import Badge from "../components/Badge";
import InputField from "../components/InputField";
import TopNavBar from "../components/TopNavBar";
import basicInfoIcon from "../assets/Icons/Basic-Info.svg";
import goalIcon from "../assets/Icons/Goal Selection.svg";
import resumeIcon from "../assets/Icons/Upload Resume.svg";
import startIcon from "../assets/Icons/Get Started.svg";
import arrowDownIcon from "../assets/Icons/Arrow-down.svg";
import closeIcon from "../assets/Icons/close.svg";
import pencilIcon from "../assets/Icons/pencil.svg";
import type { ProfileSetupData } from "./ProfileSetupReadyScreen";
import "./ProfileSetupGetStartedScreen.css";

type StepItem = {
  key: string;
  label: string;
  icon: string;
  isActive?: boolean;
};

type ProfileSetupGetStartedScreenProps = {
  onBack?: () => void;
  onGetStarted?: (profile: ProfileSetupData) => void;
};

type DropdownFieldProps = {
  label: string;
  value: string;
  placeholder: string;
  options: string[];
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (next: string) => void;
};

const STEPS: StepItem[] = [
  { key: "basic-info", label: "Basic Info", icon: basicInfoIcon, isActive: true },
  { key: "goal-selection", label: "Goal Selection", icon: goalIcon, isActive: true },
  { key: "upload-resume", label: "Upload Resume", icon: resumeIcon, isActive: true },
  { key: "get-started", label: "Get Started", icon: startIcon, isActive: true }
];

function ChevronIcon() {
  return <img src={arrowDownIcon} alt="" aria-hidden="true" className="profile-get-started-field-icon" />;
}

function SkillCloseIcon() {
  return <img src={closeIcon} alt="" aria-hidden="true" className="profile-get-started-skill-close-icon" />;
}

function DropdownField({ label, value, placeholder, options, isOpen, onToggle, onSelect }: DropdownFieldProps) {
  return (
    <div className="profile-get-started-field">
      <span className="profile-get-started-field-label">{label}</span>
      <div className={`profile-get-started-dropdown ${isOpen ? "is-open" : ""}`}>
        <button type="button" className={`profile-get-started-dropdown-trigger ${value ? "" : "is-placeholder"}`} onClick={onToggle}>
          <span>{value || placeholder}</span>
          <ChevronIcon />
        </button>
        {isOpen ? (
          <div className="profile-get-started-dropdown-menu">
            {options.map((option) => (
              <button key={option} type="button" className="profile-get-started-dropdown-option" onClick={() => onSelect(option)}>
                {option}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function ProfileSetupGetStartedScreen({ onBack, onGetStarted }: ProfileSetupGetStartedScreenProps) {
  const [name, setName] = useState("Dr Sarah");
  const [degree, setDegree] = useState("");
  const [experience, setExperience] = useState("House Job – 1 Year");
  const [skills, setSkills] = useState(["Restorative Dentistry", "Implantology"]);
  const [skillInput, setSkillInput] = useState("");
  const [openDropdown, setOpenDropdown] = useState<"degree" | "experience" | null>(null);

  const degreeOptions = ["BDS", "DDS", "DMD", "MDS", "FCPS"];
  const experienceOptions = ["Internship", "House Job – 1 Year", "2-3 Years", "4-6 Years", "7+ Years"];

  const removeSkill = (skillLabel: string) => {
    setSkills((current) => current.filter((skill) => skill !== skillLabel));
  };

  const addSkill = (rawValue: string) => {
    const value = rawValue.trim().replace(/\s+/g, " ");
    if (!value) {
      return;
    }
    const exists = skills.some((skill) => skill.toLowerCase() === value.toLowerCase());
    if (exists) {
      setSkillInput("");
      return;
    }
    setSkills((current) => [...current, value]);
    setSkillInput("");
  };

  const onSkillKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill(skillInput);
      return;
    }

    if (event.key === "Backspace" && skillInput.length === 0 && skills.length > 0) {
      setSkills((current) => current.slice(0, -1));
    }
  };

  const submitProfile = () => {
    onGetStarted?.({
      degree: degree || "BDS",
      experience: experience || "House Job – 1 Year",
      name: name.trim() || "Dr. Sarah Baxter",
      skills: skills.length > 0 ? skills : ["Restorative Dentistry"]
    });
  };

  return (
    <main className="profile-get-started-screen">
      <TopNavBar className="profile-get-started-topbar" />

      <section className="profile-get-started-content">
        <div className="profile-get-started-steps-card">
          {STEPS.map((step) => (
            <article key={step.key} className={`profile-get-started-step ${step.isActive ? "is-active" : ""}`}>
              <span className="profile-get-started-step-icon-wrap">
                <img src={step.icon} alt="" aria-hidden="true" className="profile-get-started-step-icon" />
              </span>
              <div className="profile-get-started-step-text">
                <p className="profile-get-started-step-label">{step.label}</p>
                <span className="profile-get-started-step-line" />
              </div>
            </article>
          ))}
        </div>

        <div className="profile-get-started-main-card">
          <div className="profile-get-started-main-content">
            <h1 className="profile-get-started-title">Tell a little about yourself</h1>

            <section className="profile-get-started-form-block">
              <div className="profile-get-started-message-row">
                <div className="profile-get-started-message">
                  <span className="profile-get-started-message-bar" aria-hidden="true" />
                  <h2 className="profile-get-started-message-text">Your details help us shape questions that fit your background.</h2>
                </div>
                <button type="button" className="profile-get-started-edit-btn" aria-hidden="true" tabIndex={-1}>
                  <img src={pencilIcon} alt="" className="profile-get-started-edit-icon" />
                </button>
              </div>

              <div className="profile-get-started-inputs">
                <div className="profile-get-started-input-row">
                  <InputField
                    className="profile-get-started-input-field"
                    label="Name"
                    value={name}
                    onChange={setName}
                    inputType="default"
                    inputHtmlType="text"
                  />

                  <DropdownField
                    label="Degree"
                    value={degree}
                    placeholder="Select"
                    options={degreeOptions}
                    isOpen={openDropdown === "degree"}
                    onToggle={() => setOpenDropdown((current) => (current === "degree" ? null : "degree"))}
                    onSelect={(next) => {
                      setDegree(next);
                      setOpenDropdown(null);
                    }}
                  />
                </div>

                <div className="profile-get-started-input-row">
                  <DropdownField
                    label="Experience"
                    value={experience}
                    placeholder="Select"
                    options={experienceOptions}
                    isOpen={openDropdown === "experience"}
                    onToggle={() => setOpenDropdown((current) => (current === "experience" ? null : "experience"))}
                    onSelect={(next) => {
                      setExperience(next);
                      setOpenDropdown(null);
                    }}
                  />

                  <div className="profile-get-started-field">
                    <span className="profile-get-started-field-label">Skill</span>
                    <div className="profile-get-started-skill-input">
                      {skills.map((skill) => (
                        <button
                          key={skill}
                          type="button"
                          className="profile-get-started-skill-chip-btn"
                          onClick={() => removeSkill(skill)}
                          aria-label={`Remove ${skill}`}
                        >
                          <Badge
                            label={skill}
                            size="lg"
                            color="primary"
                            style="light"
                            icon="right"
                            iconNode={<SkillCloseIcon />}
                            className="profile-get-started-skill-badge"
                          />
                        </button>
                      ))}
                      <input
                        className="profile-get-started-skill-entry"
                        type="text"
                        value={skillInput}
                        onChange={(event) => setSkillInput(event.target.value)}
                        onKeyDown={onSkillKeyDown}
                        onBlur={() => addSkill(skillInput)}
                        placeholder="Type a skill and press Enter"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="profile-get-started-action-row">
            <Button className="profile-get-started-back-btn" label="Back" size="lg" style="stroke" state="default" onClick={onBack} />
            <Button
              className="profile-get-started-submit-btn"
              label="Get Started"
              size="lg"
              style="fill"
              state="default"
              onClick={submitProfile}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
