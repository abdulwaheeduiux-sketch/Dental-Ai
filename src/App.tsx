import { useState } from "react";
import ProfileSetupBasicInfoScreen from "./screens/ProfileSetupBasicInfoScreen";
import DashboardScreen from "./screens/DashboardScreen";
import ProfileSetupGetStartedScreen from "./screens/ProfileSetupGetStartedScreen";
import ProfileSetupGoalSelectionScreen from "./screens/ProfileSetupGoalSelectionScreen";
import ProfileSetupReadyScreen from "./screens/ProfileSetupReadyScreen";
import type { ProfileSetupData } from "./screens/ProfileSetupReadyScreen";
import ProfileSetupUploadResumeScreen from "./screens/ProfileSetupUploadResumeScreen";
import InterviewSetupScreen from "./screens/InterviewSetupScreen";
import StartInterviewScreen from "./screens/StartInterviewScreen";
import SignInScreen from "./screens/SignInScreen";
import SignUpScreen from "./screens/SignUpScreen";

type AppView =
  | "sign-up"
  | "sign-in"
  | "profile-setup-basic"
  | "profile-setup-goal"
  | "profile-setup-upload"
  | "profile-setup-get-started"
  | "profile-setup-ready"
  | "dashboard"
  | "start-interview"
  | "interview-setup";

function App() {
  const [view, setView] = useState<AppView>("profile-setup-basic");
  const [profileData, setProfileData] = useState<ProfileSetupData>({
    degree: "BDS",
    experience: "House Job – 1 Year",
    name: "Dr. Sarah Baxter",
    skills: ["Restorative Dentistry", "Implantology"]
  });

  if (view === "profile-setup-basic") {
    return <ProfileSetupBasicInfoScreen onContinue={() => setView("profile-setup-goal")} />;
  }

  if (view === "profile-setup-goal") {
    return <ProfileSetupGoalSelectionScreen onBack={() => setView("profile-setup-basic")} onNext={() => setView("profile-setup-upload")} />;
  }

  if (view === "profile-setup-upload") {
    return (
      <ProfileSetupUploadResumeScreen
        onBack={() => setView("profile-setup-goal")}
        onSkip={() => setView("profile-setup-get-started")}
        onNext={() => setView("profile-setup-ready")}
      />
    );
  }

  if (view === "profile-setup-get-started") {
    return (
      <ProfileSetupGetStartedScreen
        onBack={() => setView("profile-setup-upload")}
        onGetStarted={(nextProfile) => {
          setProfileData(nextProfile);
          setView("profile-setup-ready");
        }}
      />
    );
  }

  if (view === "profile-setup-ready") {
    return (
      <ProfileSetupReadyScreen
        profile={profileData}
        onProfileChange={setProfileData}
        onBack={() => setView("profile-setup-upload")}
        onGetStarted={() => setView("dashboard")}
      />
    );
  }

  if (view === "dashboard") {
    return <DashboardScreen onStartInterview={() => setView("start-interview")} />;
  }

  if (view === "start-interview") {
    return <StartInterviewScreen onContinue={() => setView("interview-setup")} />;
  }

  if (view === "interview-setup") {
    return <InterviewSetupScreen onSkip={() => setView("dashboard")} onContinue={() => setView("dashboard")} />;
  }

  if (view === "sign-in") {
    return <SignInScreen onNavigateToSignUp={() => setView("sign-up")} />;
  }

  return <SignUpScreen onNavigateToSignIn={() => setView("sign-in")} />;
}

export default App;
