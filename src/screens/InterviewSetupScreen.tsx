import { useState } from "react";
import Button from "../components/Button";
import BottomCtaBar from "../components/BottomCtaBar";
import SidebarNav from "../components/SidebarNav";
import TopNavBar from "../components/TopNavBar";
import videoIcon from "../assets/Icons/video.svg";
import micIcon from "../assets/Icons/mic.svg";
import eyeDisabledIcon from "../assets/Icons/eye-disabled.svg";
import lockIcon from "../assets/Icons/lock.svg";
import thinkLikeDentistIcon from "../assets/Icons/Think like a dentist.svg";
import speakClearlyIcon from "../assets/Icons/Speak clearly.svg";
import takePauseIcon from "../assets/Icons/Take a pause.svg";
import "./InterviewSetupScreen.css";

type InterviewSetupScreenProps = {
  onContinue?: () => void;
  onSkip?: () => void;
};

type MicStatus = "not-tested" | "working";

type Tip = {
  description: string;
  icon: string;
  key: string;
  title: string;
};

const TIPS: Tip[] = [
  {
    key: "think",
    icon: thinkLikeDentistIcon,
    title: "Think like a dentist",
    description: "Explain your approach step by step to demonstrate clinical logic."
  },
  {
    key: "speak",
    icon: speakClearlyIcon,
    title: "Speak clearly",
    description: 'Keep a steady pace and avoid filler words like "um" or "like".'
  },
  {
    key: "pause",
    icon: takePauseIcon,
    title: "Take a pause",
    description: "It's okay to think before answering. Silence shows confidence."
  }
];

export default function InterviewSetupScreen({ onContinue, onSkip }: InterviewSetupScreenProps) {
  const [isCameraEnabled, setIsCameraEnabled] = useState(false);
  const [micStatus, setMicStatus] = useState<MicStatus>("not-tested");

  return (
    <main className="interview-setup-screen">
      <TopNavBar className="interview-setup-top-nav" />

      <div className="interview-setup-body">
        <SidebarNav className="interview-setup-sidebar" variant="Dashboard" />

        <section className="interview-setup-main-canvas">
          <header className="interview-setup-hero">
            <h1 className="interview-setup-title">You&apos;re almost ready</h1>
            <p className="interview-setup-subtitle">Let&apos;s quickly set things up and help you perform your best.</p>
          </header>

          <section className="interview-setup-content-grid">
            <article className="interview-setup-camera-card">
              <div className="interview-setup-camera-header">
                <div className="interview-setup-camera-copy">
                  <h2 className="interview-setup-camera-title">Turn on your camera</h2>
                  <p className="interview-setup-camera-subtitle">Your expressions and eye contact help us give better feedback.</p>
                </div>

                <span className="interview-setup-camera-icon-wrap" aria-hidden="true">
                  <img src={videoIcon} alt="" className="interview-setup-camera-icon" />
                </span>
              </div>

              <div className="interview-setup-camera-preview">
                <div className={`interview-setup-camera-feed ${isCameraEnabled ? "is-enabled" : ""}`} />

                {!isCameraEnabled ? (
                  <div className="interview-setup-camera-overlay">
                    <span className="interview-setup-camera-overlay-icon-wrap" aria-hidden="true">
                      <img src={eyeDisabledIcon} alt="" className="interview-setup-camera-overlay-icon" />
                    </span>
                    <p className="interview-setup-camera-overlay-title">Camera is currently disabled</p>
                    <p className="interview-setup-camera-overlay-copy">Allow browser permissions to see your preview</p>
                  </div>
                ) : null}
              </div>

              <div className="interview-setup-camera-actions">
                <Button
                  className="interview-setup-camera-btn"
                  label={isCameraEnabled ? "Disable Camera" : "Enable Camera"}
                  size="md"
                  style="fill"
                  state="default"
                  onClick={() => setIsCameraEnabled((current) => !current)}
                />

                <div className="interview-setup-camera-note">
                  <img src={lockIcon} alt="" aria-hidden="true" className="interview-setup-camera-note-icon" />
                  <span>We only use your camera during the interview to improve your feedback.</span>
                </div>
              </div>
            </article>

            <aside className="interview-setup-right-column">
              <article className="interview-setup-mic-card">
                <div className="interview-setup-mic-header">
                  <span className="interview-setup-mic-icon-wrap" aria-hidden="true">
                    <img src={micIcon} alt="" className="interview-setup-mic-icon" />
                  </span>
                  <h2 className="interview-setup-mic-title">Check your microphone</h2>
                </div>

                <p className="interview-setup-mic-subtitle">
                  Clear audio helps us understand and evaluate your responses better.
                </p>

                <div className="interview-setup-mic-status-bar">
                  <div className="interview-setup-mic-status">
                    <span className={`interview-setup-mic-dot ${micStatus === "working" ? "is-working" : ""}`} aria-hidden="true" />
                    <span>{micStatus === "working" ? "Status: Working" : "Status: Not tested"}</span>
                  </div>

                  <button
                    type="button"
                    className="interview-setup-mic-test-btn"
                    onClick={() => setMicStatus((current) => (current === "working" ? "not-tested" : "working"))}
                  >
                    {micStatus === "working" ? "Retest Microphone" : "Test Microphone"}
                  </button>
                </div>
              </article>

              <section className="interview-setup-tips-wrap">
                <p className="interview-setup-tips-heading">Professional Tips</p>

                <div className="interview-setup-tips-list">
                  {TIPS.map((tip) => (
                    <article key={tip.key} className="interview-setup-tip-card">
                      <img src={tip.icon} alt="" aria-hidden="true" className="interview-setup-tip-icon" />
                      <div className="interview-setup-tip-copy">
                        <h3 className="interview-setup-tip-title">{tip.title}</h3>
                        <p className="interview-setup-tip-description">{tip.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </aside>
          </section>

          <BottomCtaBar
            sticky
            className="interview-setup-cta-row"
            secondaryButtonClassName="interview-setup-skip-btn"
            secondaryLabel="Skip setup"
            onSecondaryClick={onSkip}
            primaryButtonClassName="interview-setup-continue-btn"
            primaryLabel="Continue"
            onPrimaryClick={onContinue}
          />
        </section>
      </div>
    </main>
  );
}
