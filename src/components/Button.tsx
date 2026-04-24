import "./Button.css";
import cubeIconAsset from "../assets/Icons/box-cube-3D.svg";

export type ButtonSize = "md" | "lg";
export type ButtonStyle = "fill" | "stroke";
export type ButtonIcon = "none" | "left" | "right";
export type ButtonState = "default" | "hover" | "focused" | "disabled";

export type ButtonProps = {
  label?: string;
  hoverLabel?: string;
  size?: ButtonSize;
  style?: ButtonStyle;
  icon?: ButtonIcon;
  state?: ButtonState;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
};

function CubeIcon() {
  return <img src={cubeIconAsset} alt="" className="btn__icon" aria-hidden="true" />;
}

export default function Button({
  label = "Button Text",
  hoverLabel,
  size = "md",
  style = "fill",
  icon = "none",
  state = "default",
  type = "button",
  onClick,
  className = ""
}: ButtonProps) {
  const hasFlipLabel = style === "fill" && state !== "disabled";
  const flipHoverLabel = hoverLabel ?? label;
  const classes = [
    "btn",
    `btn--${size}`,
    `btn--${style}`,
    `btn--${state}`,
    hasFlipLabel ? "btn--flip-label" : "",
    icon === "none" ? "btn--no-icon" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  const isDisabled = state === "disabled";

  return (
    <button type={type} className={classes} disabled={isDisabled} aria-disabled={isDisabled} onClick={onClick}>
      {icon === "left" ? <CubeIcon /> : null}
      {hasFlipLabel ? (
        <span className="btn__label-flip" aria-hidden="true">
          <span className="btn__label btn__label--default">{label}</span>
          <span className="btn__label btn__label--hover">{flipHoverLabel}</span>
        </span>
      ) : (
        <span className="btn__label">{label}</span>
      )}
      {hasFlipLabel ? <span className="btn__label-sr">{label}</span> : null}
      {icon === "right" ? <CubeIcon /> : null}
    </button>
  );
}
