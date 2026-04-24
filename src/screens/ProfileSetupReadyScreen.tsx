import { useEffect, useState } from "react";
import type { KeyboardEvent } from "react";
import Button from "../components/Button";
import Badge from "../components/Badge";
import TopNavBar from "../components/TopNavBar";
import basicInfoIcon from "../assets/Icons/Basic-Info.svg";
import goalIcon from "../assets/Icons/Goal Selection.svg";
import resumeIcon from "../assets/Icons/Upload Resume.svg";
import startIcon from "../assets/Icons/Get Started.svg";
import pencilIcon from "../assets/Icons/pencil.svg";
import closeIcon from "../assets/Icons/close.svg";
import arrowDownIcon from "../assets/Icons/Arrow-down.svg";
import "./ProfileSetupReadyScreen.css";

type StepItem = {
  key: string;
  label: string;
  icon: string;
  isActive?: boolean;
};

export type ProfileSetupData = {
  degree: string;
  experience: string;
  name: string;
  skills: string[];
};

type ProfileSetupReadyScreenProps = {
  onBack?: () => void;
  onGetStarted?: () => void;
  onProfileChange?: (data: ProfileSetupData) => void;
  profile?: ProfileSetupData;
};

const STEPS: StepItem[] = [
  { key: "basic-info", label: "Basic Info", icon: basicInfoIcon, isActive: true },
  { key: "goal-selection", label: "Goal Selection", icon: goalIcon, isActive: true },
  { key: "upload-resume", label: "Upload Resume", icon: resumeIcon, isActive: true },
  { key: "get-started", label: "Get Started", icon: startIcon, isActive: true }
];

const DEFAULT_PROFILE: ProfileSetupData = {
  degree: "BDS",
  experience: "House Job – 1 Year",
  name: "Dr. Sarah Baxter",
  skills: ["Restorative Dentistry", "Implantology"]
};

type ModalDropdownProps = {
  isOpen: boolean;
  label: string;
  onSelect: (next: string) => void;
  onToggle: () => void;
  options: string[];
  value: string;
};

function ChevronIcon() {
  return <img src={arrowDownIcon} alt="" aria-hidden="true" className="profile-ready-modal-field-icon" />;
}

function ModalDropdown({ isOpen, label, onSelect, onToggle, options, value }: ModalDropdownProps) {
  return (
    <div className="profile-ready-modal-field profile-ready-modal-field--half">
      <span className="profile-ready-modal-field-label">{label}</span>
      <div className={`profile-ready-modal-dropdown ${isOpen ? "is-open" : ""}`}>
        <button type="button" className="profile-ready-modal-dropdown-trigger" onClick={onToggle}>
          <span>{value}</span>
          <ChevronIcon />
        </button>
        {isOpen ? (
          <div className="profile-ready-modal-dropdown-menu">
            {options.map((option) => (
              <button key={option} type="button" className="profile-ready-modal-dropdown-option" onClick={() => onSelect(option)}>
                {option}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function SkillCloseIcon() {
  return <img src={closeIcon} alt="" aria-hidden="true" className="profile-ready-modal-skill-close-icon" />;
}

export default function ProfileSetupReadyScreen({ onBack, onGetStarted, onProfileChange, profile }: ProfileSetupReadyScreenProps) {
  const data = profile ?? DEFAULT_PROFILE;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalName, setModalName] = useState(data.name);
  const [modalDegree, setModalDegree] = useState(data.degree);
  const [modalExperience, setModalExperience] = useState(data.experience);
  const [modalSkills, setModalSkills] = useState<string[]>(data.skills);
  const [modalSkillInput, setModalSkillInput] = useState("");
  const [openDropdown, setOpenDropdown] = useState<"degree" | "experience" | null>(null);

  const degreeOptions = ["BDS", "DDS", "DMD", "MDS", "FCPS"];
  const experienceOptions = ["Internship", "House Job – 1 Year", "2-3 Years", "4-6 Years", "7+ Years"];

  useEffect(() => {
    setModalName(data.name);
    setModalDegree(data.degree);
    setModalExperience(data.experience);
    setModalSkills(data.skills);
  }, [data.degree, data.experience, data.name, data.skills]);

  const openModal = () => {
    setModalName(data.name);
    setModalDegree(data.degree);
    setModalExperience(data.experience);
    setModalSkills(data.skills);
    setModalSkillInput("");
    setOpenDropdown(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setOpenDropdown(null);
  };

  const addSkill = (rawValue: string) => {
    const value = rawValue.trim().replace(/\s+/g, " ");
    if (!value) {
      return;
    }
    const exists = modalSkills.some((skill) => skill.toLowerCase() === value.toLowerCase());
    if (exists) {
      setModalSkillInput("");
      return;
    }
    setModalSkills((current) => [...current, value]);
    setModalSkillInput("");
  };

  const onSkillKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill(modalSkillInput);
      return;
    }

    if (event.key === "Backspace" && modalSkillInput.length === 0 && modalSkills.length > 0) {
      setModalSkills((current) => current.slice(0, -1));
    }
  };

  return (
    <main className="profile-ready-screen">
      <TopNavBar className="profile-ready-topbar" />

      <section className="profile-ready-content">
        <div className="profile-ready-steps-card">
          {STEPS.map((step) => (
            <article key={step.key} className={`profile-ready-step ${step.isActive ? "is-active" : ""}`}>
              <span className="profile-ready-step-icon-wrap">
                <img src={step.icon} alt="" aria-hidden="true" className="profile-ready-step-icon" />
              </span>
              <div className="profile-ready-step-text">
                <p className="profile-ready-step-label">{step.label}</p>
                <span className="profile-ready-step-line" />
              </div>
            </article>
          ))}
        </div>

        <div className="profile-ready-main-card">
          <div className="profile-ready-main-content">
            <h1 className="profile-ready-title">You&apos;re all set to begin</h1>

            <section className="profile-ready-summary-block">
              <div className="profile-ready-message-row">
                <div className="profile-ready-message">
                  <span className="profile-ready-message-bar" aria-hidden="true" />
                  <h2 className="profile-ready-message-text">Your details are ready. This will help us tailor your interview experience.</h2>
                </div>
                <button type="button" className="profile-ready-edit-btn" onClick={openModal} aria-label="Edit details">
                  <img src={pencilIcon} alt="" className="profile-ready-edit-icon" />
                </button>
              </div>

              <div className="profile-ready-details-grid">
                <div className="profile-ready-detail-item">
                  <p className="profile-ready-detail-label">Name</p>
                  <p className="profile-ready-detail-value">{data.name}</p>
                </div>

                <div className="profile-ready-detail-item">
                  <p className="profile-ready-detail-label">Degree</p>
                  <p className="profile-ready-detail-value">{data.degree}</p>
                </div>

                <div className="profile-ready-detail-item">
                  <p className="profile-ready-detail-label">Experience</p>
                  <p className="profile-ready-detail-value">{data.experience}</p>
                </div>
              </div>

              <div className="profile-ready-skills">
                <p className="profile-ready-detail-label">Skills</p>
                <div className="profile-ready-skill-list">
                  {data.skills.map((skill) => (
                    <Badge key={skill} label={skill} size="lg" color="primary" style="light" icon="none" className="profile-ready-skill-badge" />
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className="profile-ready-action-row">
            <Button className="profile-ready-back-btn" label="Back" size="lg" style="stroke" state="default" onClick={onBack} />
            <Button
              className="profile-ready-submit-btn"
              label="Get Started"
              size="lg"
              style="fill"
              state="default"
              onClick={onGetStarted}
            />
          </div>
        </div>
      </section>

      {isModalOpen ? (
        <div className="profile-ready-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="edit-details-title">
          <div className="profile-ready-modal">
            <button type="button" className="profile-ready-modal-close" onClick={closeModal} aria-label="Close edit details modal">
              <img src={closeIcon} alt="" className="profile-ready-modal-close-icon" />
            </button>

            <div className="profile-ready-modal-heading">
              <h2 id="edit-details-title" className="profile-ready-modal-title">
                Edit Details
              </h2>
            </div>

            <div className="profile-ready-modal-content">
              <div className="profile-ready-modal-fields">
                <label className="profile-ready-modal-field">
                  <span className="profile-ready-modal-field-label">Name</span>
                  <input
                    className="profile-ready-modal-input"
                    type="text"
                    value={modalName}
                    onChange={(event) => setModalName(event.target.value)}
                  />
                </label>

                <div className="profile-ready-modal-field-row">
                  <ModalDropdown
                    label="Degree"
                    value={modalDegree}
                    options={degreeOptions}
                    isOpen={openDropdown === "degree"}
                    onToggle={() => setOpenDropdown((current) => (current === "degree" ? null : "degree"))}
                    onSelect={(next) => {
                      setModalDegree(next);
                      setOpenDropdown(null);
                    }}
                  />

                  <ModalDropdown
                    label="Experience"
                    value={modalExperience}
                    options={experienceOptions}
                    isOpen={openDropdown === "experience"}
                    onToggle={() => setOpenDropdown((current) => (current === "experience" ? null : "experience"))}
                    onSelect={(next) => {
                      setModalExperience(next);
                      setOpenDropdown(null);
                    }}
                  />
                </div>

                <label className="profile-ready-modal-field profile-ready-modal-field--skills">
                  <span className="profile-ready-modal-field-label">Skill</span>
                  <div className="profile-ready-modal-skills-input">
                    {modalSkills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        className="profile-ready-modal-skill-chip-btn"
                        onClick={() => setModalSkills((current) => current.filter((item) => item !== skill))}
                      >
                        <Badge
                          label={skill}
                          size="lg"
                          color="primary"
                          style="light"
                          icon="right"
                          iconNode={<SkillCloseIcon />}
                          className="profile-ready-modal-skill-badge"
                        />
                      </button>
                    ))}
                    <input
                      className="profile-ready-modal-skill-entry"
                      type="text"
                      value={modalSkillInput}
                      placeholder="Type a skill and press Enter"
                      onChange={(event) => setModalSkillInput(event.target.value)}
                      onKeyDown={onSkillKeyDown}
                      onBlur={() => addSkill(modalSkillInput)}
                    />
                  </div>
                </label>
              </div>

              <div className="profile-ready-modal-actions">
                <Button className="profile-ready-modal-cancel-btn" label="Cancel" size="md" style="stroke" state="default" onClick={closeModal} />
                <Button
                  className="profile-ready-modal-save-btn"
                  label="Save"
                  size="md"
                  style="fill"
                  state="default"
                  onClick={() => {
                    onProfileChange?.({
                      name: modalName.trim() || data.name,
                      degree: modalDegree,
                      experience: modalExperience,
                      skills: modalSkills
                    });
                    closeModal();
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
