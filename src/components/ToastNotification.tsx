import type { CSSProperties } from "react";
import closeIcon from "../assets/Icons/close.svg";
import errorIcon from "../assets/Icons/error-4.svg";
import infoIcon from "../assets/Icons/Info.svg";
import successIcon from "../assets/Icons/Check-green.svg";
import warningIcon from "../assets/Icons/error-6.svg";
import "./ToastNotification.css";

export type ToastVariant = "success" | "info" | "warning" | "danger";

type ToastNotificationProps = {
  variant?: ToastVariant;
  message?: string;
  onClose?: () => void;
  className?: string;
  durationMs?: number;
  showTimer?: boolean;
};

const TOAST_COPY: Record<ToastVariant, string> = {
  success: "Success! Action Completed",
  info: "Heads Up! New Information",
  warning: "Alert: Double Check Required",
  danger: "Something Went Wrong"
};

const TOAST_ICON: Record<ToastVariant, string> = {
  success: successIcon,
  info: infoIcon,
  warning: warningIcon,
  danger: errorIcon
};

export default function ToastNotification({
  variant = "success",
  message,
  onClose,
  className = "",
  durationMs = 2600,
  showTimer = true
}: ToastNotificationProps) {
  const rootClass = ["toast-notification", `toast-notification--${variant}`, className].filter(Boolean).join(" ");
  const text = message ?? TOAST_COPY[variant];
  const timerStyle = { "--toast-duration": `${durationMs}ms` } as CSSProperties;

  return (
    <div className={rootClass} role="status" aria-live="polite">
      <div className="toast-notification__body">
        <div className="toast-notification__content">
          <span className="toast-notification__icon-wrap" aria-hidden="true">
            <img src={TOAST_ICON[variant]} alt="" className="toast-notification__icon" />
          </span>
          <p className="toast-notification__message">{text}</p>
        </div>
        <button
          type="button"
          className="toast-notification__close"
          onClick={onClose}
          aria-label="Close notification"
        >
          <img src={closeIcon} alt="" className="toast-notification__close-icon" aria-hidden="true" />
        </button>
        {showTimer ? (
          <span className="toast-notification__timer-track" aria-hidden="true">
            <span className="toast-notification__timer-bar" style={timerStyle} />
          </span>
        ) : null}
      </div>
    </div>
  );
}
