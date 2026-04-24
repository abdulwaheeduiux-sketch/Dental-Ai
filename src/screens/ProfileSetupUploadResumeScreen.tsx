import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import Button from "../components/Button";
import TopNavBar from "../components/TopNavBar";
import ToastNotification from "../components/ToastNotification";
import basicInfoIcon from "../assets/Icons/Basic-Info.svg";
import goalIcon from "../assets/Icons/Goal Selection.svg";
import resumeIcon from "../assets/Icons/Upload Resume.svg";
import startIcon from "../assets/Icons/Get Started.svg";
import uploadIcon from "../assets/Icons/upload.svg";
import fileTypeIcon from "../assets/Icons/File type icon.svg";
import checkIcon from "../assets/Icons/check-mark.svg";
import "./ProfileSetupUploadResumeScreen.css";

type StepItem = {
  key: string;
  label: string;
  icon: string;
  isActive?: boolean;
};

type ProfileSetupUploadResumeScreenProps = {
  onBack?: () => void;
  onNext?: () => void;
  onSkip?: () => void;
};

const STEPS: StepItem[] = [
  { key: "basic-info", label: "Basic Info", icon: basicInfoIcon, isActive: true },
  { key: "goal-selection", label: "Goal Selection", icon: goalIcon, isActive: true },
  { key: "upload-resume", label: "Upload Resume", icon: resumeIcon, isActive: true },
  { key: "get-started", label: "Get Started", icon: startIcon }
];

export default function ProfileSetupUploadResumeScreen({ onBack, onNext, onSkip }: ProfileSetupUploadResumeScreenProps) {
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isProgressAnimating, setIsProgressAnimating] = useState(false);
  const [isMissingFileToastVisible, setIsMissingFileToastVisible] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showMissingFileToast = () => {
    setIsMissingFileToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setIsMissingFileToastVisible(false);
      toastTimerRef.current = null;
    }, 2600);
  };

  const openPicker = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setUploadedFileName(file.name);
    setIsProgressAnimating(true);
    setIsMissingFileToastVisible(false);
    window.setTimeout(() => setIsProgressAnimating(false), 1200);
  };

  const removeFile = () => {
    setUploadedFileName(null);
    setIsProgressAnimating(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleNextClick = () => {
    if (!uploadedFileName) {
      showMissingFileToast();
      return;
    }
    onNext?.();
  };

  return (
    <main className="profile-upload-screen">
      {isMissingFileToastVisible ? (
        <ToastNotification
          className="profile-upload-toast"
          variant="warning"
          message="Upload a resume first or use Skip for Now."
          onClose={() => setIsMissingFileToastVisible(false)}
        />
      ) : null}

      <TopNavBar className="profile-upload-topbar" />

      <section className="profile-upload-content">
        <div className="profile-upload-steps-card">
          {STEPS.map((step) => (
            <article key={step.key} className={`profile-upload-step ${step.isActive ? "is-active" : ""}`}>
              <span className="profile-upload-step-icon-wrap">
                <img src={step.icon} alt="" aria-hidden="true" className="profile-upload-step-icon" />
              </span>
              <div className="profile-upload-step-text">
                <p className="profile-upload-step-label">{step.label}</p>
                <span className="profile-upload-step-line" />
              </div>
            </article>
          ))}
        </div>

        <div className="profile-upload-main-card">
          <div className="profile-upload-main-content">
            <h1 className="profile-upload-title">Let&apos;s personalize your practice</h1>

            <section className="profile-upload-question-block">
              <h2 className="profile-upload-question">Upload your resume (Recommended)</h2>

              <input
                ref={fileInputRef}
                className="profile-upload-input"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={onFileChange}
              />

              {uploadedFileName ? (
                <div className="profile-upload-file-state" aria-label="Uploaded resume file">
                  <div className="profile-upload-file-card">
                    <div className="profile-upload-file-content">
                      <img src={fileTypeIcon} alt="" aria-hidden="true" className="profile-upload-file-type-icon" />

                      <div className="profile-upload-file-info">
                        <p className="profile-upload-file-name">{uploadedFileName}</p>

                        <div className="profile-upload-progress-wrap">
                          <div className="profile-upload-progress-track" aria-hidden="true">
                            <span className={`profile-upload-progress-bar ${isProgressAnimating ? "is-animating" : ""}`} />
                          </div>
                          <span className="profile-upload-progress-label">100%</span>
                        </div>
                      </div>
                    </div>

                    <span className="profile-upload-file-status" aria-hidden="true">
                      <img src={checkIcon} alt="" className="profile-upload-file-status-icon" />
                    </span>
                  </div>

                  <div className="profile-upload-file-actions">
                    <button type="button" className="profile-upload-file-link profile-upload-file-link--replace" onClick={openPicker}>
                      Replace file
                    </button>
                    <span className="profile-upload-file-divider" aria-hidden="true" />
                    <button type="button" className="profile-upload-file-link profile-upload-file-link--delete" onClick={removeFile}>
                      Delete
                    </button>
                  </div>
                </div>
              ) : (
                <button type="button" className="profile-upload-dropzone" aria-label="Upload resume PDF or Word document" onClick={openPicker}>
                  <img src={uploadIcon} alt="" aria-hidden="true" className="profile-upload-dropzone-icon" />
                  <span className="profile-upload-dropzone-label">Select .pdf file or drag &amp; drop here</span>
                </button>
              )}
            </section>
          </div>

          <div className="profile-upload-action-row">
            <Button className="profile-upload-back-btn" label="Back" size="lg" style="stroke" state="default" onClick={onBack} />
            <button type="button" className="profile-upload-skip-btn" onClick={onSkip}>
              Skip for Now
            </button>
            <Button className="profile-upload-next-btn" label="Next" size="lg" style="fill" state="default" onClick={handleNextClick} />
          </div>
        </div>
      </section>
    </main>
  );
}
