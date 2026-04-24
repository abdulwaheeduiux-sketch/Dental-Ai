import { useState } from "react";
import ProfileSetupBasicInfoScreen from "./screens/ProfileSetupBasicInfoScreen";
import ProfileSetupGetStartedScreen from "./screens/ProfileSetupGetStartedScreen";
import ProfileSetupGoalSelectionScreen from "./screens/ProfileSetupGoalSelectionScreen";
import ProfileSetupUploadResumeScreen from "./screens/ProfileSetupUploadResumeScreen";
import SignInScreen from "./screens/SignInScreen";
import SignUpScreen from "./screens/SignUpScreen";

type AppView =
  | "sign-up"
  | "sign-in"
  | "profile-setup-basic"
  | "profile-setup-goal"
  | "profile-setup-upload"
  | "profile-setup-get-started";

function App() {
  const [view, setView] = useState<AppView>("profile-setup-basic");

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
        onNext={() => setView("profile-setup-get-started")}
      />
    );
  }

  if (view === "profile-setup-get-started") {
    return <ProfileSetupGetStartedScreen onBack={() => setView("profile-setup-upload")} onGetStarted={() => setView("profile-setup-get-started")} />;
  }

  if (view === "sign-in") {
    return <SignInScreen onNavigateToSignUp={() => setView("sign-up")} />;
  }

  return <SignUpScreen onNavigateToSignIn={() => setView("sign-in")} />;
}

export default App;
