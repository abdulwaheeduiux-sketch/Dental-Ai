import "./Button.css";
import cubeIconAsset from "../assets/Icons/box-cube-3D.svg";

export type ButtonSize = "md" | "lg";
export type ButtonStyle = "fill" | "stroke";
export type ButtonIcon = "none" | "left" | "right";
export type ButtonState = "default" | "hover" | "focused" | "disabled";

export type ButtonProps = {
  label?: string;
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
  size = "md",
  style = "fill",
  icon = "none",
  state = "default",
  type = "button",
  onClick,
  className = ""
}: ButtonProps) {
  const classes = [
    "btn",
    `btn--${size}`,
    `btn--${style}`,
    `btn--${state}`,
    icon === "none" ? "btn--no-icon" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  const isDisabled = state === "disabled";

  return (
    <button type={type} className={classes} disabled={isDisabled} aria-disabled={isDisabled} onClick={onClick}>
      {icon === "left" ? <CubeIcon /> : null}
      <span className="btn__label">{label}</span>
      {icon === "right" ? <CubeIcon /> : null}
    </button>
  );
}
