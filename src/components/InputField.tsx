import { useState, type ChangeEvent, type ReactNode } from "react";
import "./InputField.css";
import mailIconAsset from "../assets/Icons/messages.svg";
import infoIconAsset from "../assets/Icons/info.svg";
import successIconAsset from "../assets/Icons/check-mark-circle.svg";
import alertIconAsset from "../assets/Icons/error-2.svg";

export type InputType = "default" | "error" | "success";
export type InputState = "default" | "filled" | "focused" | "disabled";

type InputFieldProps = {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  label?: string;
  hintText?: string;
  inputType?: InputType;
  state?: InputState;
  disabled?: boolean;
  inputHtmlType?: "text" | "email" | "password";
  name?: string;
  showLeftIcon?: boolean;
  showRightIcon?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
};

function MailIcon() {
  return <img src={mailIconAsset} alt="" className="input-icon" aria-hidden="true" />;
}

function InfoIcon() {
  return <img src={infoIconAsset} alt="" className="input-icon input-icon--sm" aria-hidden="true" />;
}

function CheckIcon() {
  return <img src={successIconAsset} alt="" className="input-icon input-icon--sm" aria-hidden="true" />;
}

function AlertIcon() {
  return <img src={alertIconAsset} alt="" className="input-icon input-icon--sm" aria-hidden="true" />;
}

function getDefaultRightIcon(inputType: InputType) {
  if (inputType === "error") return <AlertIcon />;
  if (inputType === "success") return <CheckIcon />;
  return <InfoIcon />;
}

export default function InputField({
  placeholder = "info@gmail.com",
  value,
  defaultValue = "",
  onChange,
  onFocus,
  onBlur,
  label,
  hintText,
  inputType = "default",
  state,
  disabled = false,
  inputHtmlType = "text",
  name,
  showLeftIcon = false,
  showRightIcon = false,
  leftIcon,
  rightIcon,
  className = ""
}: InputFieldProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(false);

  const currentValue = value ?? internalValue;
  const hasTypedValue = currentValue.length > 0;
  const isDisabled = disabled || state === "disabled";

  const visualState: InputState =
    state ??
    (isDisabled ? "disabled" : isFocused ? "focused" : hasTypedValue ? "filled" : "default");

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextValue = event.target.value;
    if (value === undefined) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
  }

  const rootClass = [
    "input-field",
    `input-field--${inputType}`,
    `input-field--${visualState}`,
    className
  ]
    .filter(Boolean)
    .join(" ");

  const inputClass = [
    "input-shell",
    `input-shell--${inputType}`,
    `input-shell--${visualState}`
  ].join(" ");

  const textClass = [
    "input-native",
    hasTypedValue ? "input-native--value" : "input-native--placeholder",
    isDisabled ? "input-native--disabled" : ""
  ]
    .filter(Boolean)
    .join(" ");

  const hintClass = [
    "input-hint",
    `input-hint--${inputType}`,
    isDisabled ? "input-hint--disabled" : "",
    visualState === "focused" && (inputType === "error" || inputType === "success") ? "input-hint--focused" : ""
  ]
    .filter(Boolean)
    .join(" ");

  const labelClass = [
    "input-label",
    isDisabled ? "input-label--disabled" : "",
    visualState === "focused" && (inputType === "error" || inputType === "success") ? "input-label--focused" : ""
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClass}>
      {label ? <p className={labelClass}>{label}</p> : null}

      <div className={inputClass} aria-disabled={isDisabled}>
        <div className="input-content">
          {showLeftIcon ? <span className="input-icon-wrap">{leftIcon ?? <MailIcon />}</span> : null}
          <input
            className={textClass}
            type={inputHtmlType}
            name={name}
            placeholder={placeholder}
            value={currentValue}
            onChange={handleChange}
            onFocus={() => {
              setIsFocused(true);
              onFocus?.();
            }}
            onBlur={() => {
              setIsFocused(false);
              onBlur?.();
            }}
            disabled={isDisabled}
          />
        </div>

        {showRightIcon ? <span className="input-icon-wrap">{rightIcon ?? getDefaultRightIcon(inputType)}</span> : null}
      </div>

      {hintText ? <p className={hintClass}>{hintText}</p> : null}
    </div>
  );
}
