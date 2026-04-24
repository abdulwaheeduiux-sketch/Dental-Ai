import { useState } from "react";
import Button from "../components/Button";
import InputField from "../components/InputField";
import SelectionControl from "../components/SelectionControl";
import gravizeLogo from "../assets/logo-gravize.svg";
import signInGraphic from "../assets/signin-graphic.png";
import eyeDisabledIcon from "../assets/Icons/eye-disabled.svg";
import { MIN_PASSWORD_LENGTH, getRequiredError, isValidEmail } from "../utils/validation";
import "./SignInScreen.css";

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21.8 12.2c0-.75-.07-1.48-.2-2.18H12v4.12h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.41 3.04-7.58Z" fill="#4285F4" />
      <path d="M12 22c2.76 0 5.08-.92 6.77-2.5l-3.3-2.56c-.92.62-2.1.99-3.47.99-2.67 0-4.93-1.8-5.74-4.22H2.84v2.64A10 10 0 0 0 12 22Z" fill="#34A853" />
      <path d="M6.26 13.71A6 6 0 0 1 5.94 12c0-.6.11-1.17.32-1.71V7.65H2.84A10 10 0 0 0 2 12c0 1.58.38 3.08 1.05 4.35l3.2-2.64Z" fill="#FBBC05" />
      <path d="M12 6.05c1.5 0 2.85.52 3.92 1.53l2.95-2.95C17.07 2.96 14.75 2 12 2A10 10 0 0 0 2.84 7.65l3.42 2.64C7.07 7.85 9.33 6.05 12 6.05Z" fill="#EA4335" />
    </svg>
  );
}

type SignInScreenProps = {
  onNavigateToSignUp?: () => void;
};

export default function SignInScreen({ onNavigateToSignUp }: SignInScreenProps) {
  const [formValues, setFormValues] = useState({
    email: "",
    password: ""
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [activeField, setActiveField] = useState<"email" | "password" | null>(null);

  function validate(values = formValues) {
    const nextErrors: Record<string, string> = {};

    if (!values.email.trim()) {
      nextErrors.email = getRequiredError("Email");
    } else if (!isValidEmail(values.email)) {
      nextErrors.email = "Please enter a valid email address";
    }

    if (!values.password.trim()) {
      nextErrors.password = getRequiredError("Password");
    } else if (values.password.length < MIN_PASSWORD_LENGTH) {
      nextErrors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
    }

    return nextErrors;
  }

  function handleBlur(field: "email" | "password") {
    setActiveField(null);
    setTouched((previous) => ({ ...previous, [field]: true }));
    setErrors(validate());
  }

  function handleSubmit() {
    const nextErrors = validate();
    setTouched({
      email: true,
      password: true
    });
    setErrors(nextErrors);
  }

  function getVisibleError(field: "email" | "password") {
    if (activeField) {
      if (activeField !== field) return undefined;
      return touched[field] ? errors[field] : undefined;
    }

    const firstFieldWithError = (["email", "password"] as const).find((key) => touched[key] && errors[key]);
    if (!firstFieldWithError || firstFieldWithError !== field) return undefined;
    return errors[field];
  }

  return (
    <main className="signin-screen">
      <section className="signin-left">
        <div className="signin-form-wrap">
          <div className="signin-brand-logo" aria-label="Gravize logo">
            <img src={gravizeLogo} alt="Gravize" className="signin-brand-logo-image" />
          </div>

          <div className="signin-form-card">
            <button type="button" className="signin-google-btn">
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>

            <div className="signin-divider-row">
              <span className="signin-divider-line" />
              <span className="signin-divider-text">Or</span>
              <span className="signin-divider-line" />
            </div>

            <div className="signin-fields-stack">
              <InputField
                className="signin-auth-input"
                label="Email"
                placeholder="Enter your email"
                inputHtmlType="email"
                name="email"
                value={formValues.email}
                onChange={(value) => {
                  setFormValues((previous) => ({ ...previous, email: value }));
                  if (touched.email) setErrors(validate({ ...formValues, email: value }));
                }}
                onFocus={() => setActiveField("email")}
                onBlur={() => handleBlur("email")}
                inputType={getVisibleError("email") ? "error" : "default"}
                hintText={getVisibleError("email")}
              />
              <InputField
                className="signin-auth-input"
                label="Password"
                placeholder="Enter password"
                inputHtmlType="password"
                name="password"
                showRightIcon
                rightIcon={<img src={eyeDisabledIcon} alt="" className="signin-inline-icon" aria-hidden="true" />}
                value={formValues.password}
                onChange={(value) => {
                  setFormValues((previous) => ({ ...previous, password: value }));
                  if (touched.password) setErrors(validate({ ...formValues, password: value }));
                }}
                onFocus={() => setActiveField("password")}
                onBlur={() => handleBlur("password")}
                inputType={getVisibleError("password") ? "error" : "default"}
                hintText={getVisibleError("password")}
              />
            </div>

            <div className="signin-remember-row">
              <SelectionControl
                size="md"
                type="checkbox"
                state="default"
                checked={rememberMe}
                onChange={setRememberMe}
                text={false}
                className="signin-remember-control"
              />
              <p className="signin-remember-text">By creating an account, you agree to the Terms and Conditions and our Privacy Policy</p>
            </div>

            <Button className="signin-submit-btn" label="Sign In" size="md" style="fill" state="default" onClick={handleSubmit} />

            <p className="signin-switch">
              Don&apos;t have an account?{" "}
              <a
                href="#signup"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigateToSignUp?.();
                }}
              >
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="signin-right">
        <img src={signInGraphic} alt="AI interview assessment graphic" className="signin-graphic-image" />
      </section>
    </main>
  );
}
