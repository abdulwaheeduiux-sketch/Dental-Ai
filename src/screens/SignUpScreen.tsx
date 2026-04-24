import { useState } from "react";
import Button from "../components/Button";
import InputField from "../components/InputField";
import SelectionControl from "../components/SelectionControl";
import gravizeLogo from "../assets/logo-gravize.svg";
import signUpGraphic from "../assets/signin-graphic.png";
import eyeDisabledIcon from "../assets/Icons/eye-disabled.svg";
import { MIN_PASSWORD_LENGTH, getRequiredError, isValidEmail } from "../utils/validation";
import "./SignUpScreen.css";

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

type SignUpScreenProps = {
  onNavigateToSignIn?: () => void;
};

export default function SignUpScreen({ onNavigateToSignIn }: SignUpScreenProps) {
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [activeField, setActiveField] = useState<"name" | "email" | "password" | null>(null);

  function validate(values = formValues, agreedToTerms = agreed) {
    const nextErrors: Record<string, string> = {};

    if (!values.name.trim()) {
      nextErrors.name = getRequiredError("Name");
    }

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

    if (!agreedToTerms) {
      nextErrors.agreed = "Please accept Terms and Privacy Policy";
    }

    return nextErrors;
  }

  function handleBlur(field: "name" | "email" | "password") {
    setActiveField(null);
    setTouched((previous) => ({ ...previous, [field]: true }));
    setErrors(validate());
  }

  function handleSubmit() {
    const nextErrors = validate();
    setTouched({
      name: true,
      email: true,
      password: true,
      agreed: true
    });
    setErrors(nextErrors);
  }

  function getVisibleError(field: "name" | "email" | "password") {
    if (activeField) {
      if (activeField !== field) return undefined;
      return touched[field] ? errors[field] : undefined;
    }

    const firstFieldWithError = (["name", "email", "password"] as const).find((key) => touched[key] && errors[key]);
    if (!firstFieldWithError || firstFieldWithError !== field) return undefined;
    return errors[field];
  }

  return (
    <main className="signup-screen">
      <section className="signup-left">
        <div className="signup-form-wrap">
          <div className="brand-logo" aria-label="Gravize logo">
            <img src={gravizeLogo} alt="Gravize" className="brand-logo-image" />
          </div>

          <div className="signup-form-card">
            <button type="button" className="google-btn">
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>

            <div className="divider-row">
              <span className="divider-line" />
              <span className="divider-text">Or</span>
              <span className="divider-line" />
            </div>

            <div className="fields-stack">
              <InputField
                className="auth-input"
                label="Your Name"
                placeholder="Enter your name"
                value={formValues.name}
                onChange={(value) => {
                  setFormValues((previous) => ({ ...previous, name: value }));
                  if (touched.name) setErrors(validate({ ...formValues, name: value }, agreed));
                }}
                onFocus={() => setActiveField("name")}
                onBlur={() => handleBlur("name")}
                inputType={getVisibleError("name") ? "error" : "default"}
                hintText={getVisibleError("name")}
              />
              <InputField
                className="auth-input"
                label="Email"
                placeholder="Enter your email"
                inputHtmlType="email"
                name="email"
                value={formValues.email}
                onChange={(value) => {
                  setFormValues((previous) => ({ ...previous, email: value }));
                  if (touched.email) setErrors(validate({ ...formValues, email: value }, agreed));
                }}
                onFocus={() => setActiveField("email")}
                onBlur={() => handleBlur("email")}
                inputType={getVisibleError("email") ? "error" : "default"}
                hintText={getVisibleError("email")}
              />
              <InputField
                className="auth-input"
                label="Password"
                placeholder="Enter password"
                inputHtmlType="password"
                name="password"
                showRightIcon
                rightIcon={<img src={eyeDisabledIcon} alt="" className="signup-inline-icon" aria-hidden="true" />}
                value={formValues.password}
                onChange={(value) => {
                  setFormValues((previous) => ({ ...previous, password: value }));
                  if (touched.password) setErrors(validate({ ...formValues, password: value }, agreed));
                }}
                onFocus={() => setActiveField("password")}
                onBlur={() => handleBlur("password")}
                inputType={getVisibleError("password") ? "error" : "default"}
                hintText={getVisibleError("password")}
              />
            </div>

            <div className="terms-row">
              <SelectionControl
                size="sm"
                type="checkbox"
                state="default"
                checked={agreed}
                onChange={(nextValue) => {
                  setAgreed(nextValue);
                  if (touched.agreed) setErrors(validate(formValues, nextValue));
                }}
                text={false}
                className="terms-control"
              />
              <p className={`terms-text ${touched.agreed && errors.agreed ? "terms-text--error" : ""}`}>
                By creating an account, you agree to the <a href="#terms">Terms and Conditions</a> and our{" "}
                <a href="#privacy">Privacy Policy</a>
              </p>
            </div>

            <Button className="auth-submit-btn" label="Sign Up" size="md" style="fill" state="default" onClick={handleSubmit} />

            <p className="signup-switch">
              Already have an account?{" "}
              <a
                href="#signin"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigateToSignIn?.();
                }}
              >
                Sign In
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="signup-right">
        <img src={signUpGraphic} alt="AI interview assessment graphic" className="signup-graphic-image" />
      </section>
    </main>
  );
}
