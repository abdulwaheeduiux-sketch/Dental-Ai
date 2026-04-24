import Button from "../components/Button";
import SidebarNav from "../components/SidebarNav";
import TopNavBar from "../components/TopNavBar";
import answerQuestionsIcon from "../assets/Icons/Answer questions.svg";
import getFeedbackIcon from "../assets/Icons/Get feedback.svg";
import improveRepeatIcon from "../assets/Icons/Improve & repeat.svg";
import checkCircleIcon from "../assets/Icons/Check-green.svg";
import rightGraphicsDashboard from "../assets/right-graphics-dashboard.png";
import "./DashboardScreen.css";

type FeatureCard = {
  description: string;
  icon: string;
  key: string;
  title: string;
};

type DashboardScreenProps = {
  onStartInterview?: () => void;
};

const INTERVIEW_FEATURES = ["Real interview questions", "Instant feedback after each response", "Clear improvement suggestions"];

const FEATURE_CARDS: FeatureCard[] = [
  {
    key: "answer-questions",
    title: "Answer questions",
    description: "Speak or type your responses to real dental scenarios, including clinical ethics and patient management.",
    icon: answerQuestionsIcon
  },
  {
    key: "get-feedback",
    title: "Get feedback",
    description: "Understand what you did well and receive specific pointers on your medical reasoning and chairside manner.",
    icon: getFeedbackIcon
  },
  {
    key: "improve-repeat",
    title: "Improve & repeat",
    description: "Keep at it with fresh tips and strategies, and you'll be confidently acing that interview before you know it.",
    icon: improveRepeatIcon
  }
];

export default function DashboardScreen({ onStartInterview }: DashboardScreenProps) {
  return (
    <main className="dashboard-screen">
      <TopNavBar className="dashboard-top-nav" />

      <div className="dashboard-body">
        <SidebarNav className="dashboard-sidebar" variant="Dashboard" />

        <section className="dashboard-main-canvas">
          <header className="dashboard-hero">
            <p className="dashboard-welcome-back">Welcome back</p>
            <h1 className="dashboard-title">
              Hi Sarah <span aria-hidden="true">👋</span>
              <br />
              Let&apos;s get you ready for your first interview
            </h1>
          </header>

          <div className="dashboard-card-stack">
            <section className="dashboard-primary-card" aria-label="Start your interview">
              <div className="dashboard-primary-content">
                <h2 className="dashboard-primary-title">Start your interview</h2>
                <p className="dashboard-primary-copy">
                  Experience a realistic dental interview and see how you perform across communication, structure, and professionalism.
                </p>

                <ul className="dashboard-feature-list">
                  {INTERVIEW_FEATURES.map((item) => (
                    <li key={item} className="dashboard-feature-item">
                      <img src={checkCircleIcon} alt="" aria-hidden="true" className="dashboard-feature-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="dashboard-start-btn"
                  label="Start Now"
                  size="md"
                  style="fill"
                  state="default"
                  onClick={onStartInterview}
                />
              </div>

              <figure className="dashboard-primary-media">
                <img src={rightGraphicsDashboard} alt="Interview practice preview" className="dashboard-primary-media-image" />
              </figure>
            </section>

            <section className="dashboard-feature-cards" aria-label="Dashboard features">
              {FEATURE_CARDS.map((card) => (
                <article key={card.key} className="dashboard-feature-card">
                  <div className="dashboard-feature-icon-wrap">
                    <img src={card.icon} alt="" aria-hidden="true" className="dashboard-feature-icon" />
                  </div>
                  <h3 className="dashboard-feature-title">{card.title}</h3>
                  <p className="dashboard-feature-description">{card.description}</p>
                </article>
              ))}
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
