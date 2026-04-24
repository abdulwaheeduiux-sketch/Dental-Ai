import checkIcon from "../assets/Icons/check-mark.svg";
import "./SelectionControl.css";

export type SelectionSize = "sm" | "md";
export type SelectionType = "checkbox" | "radio";
export type SelectionState = "default" | "hover" | "focused" | "disabled";

type SelectionControlProps = {
  size?: SelectionSize;
  type?: SelectionType;
  state?: SelectionState;
  checked?: boolean;
  text?: boolean;
  label?: string;
  name?: string;
  onChange?: (checked: boolean) => void;
  className?: string;
};

export default function SelectionControl({
  size = "sm",
  type = "checkbox",
  state = "default",
  checked = false,
  text = false,
  label = "Remember me",
  name,
  onChange,
  className = ""
}: SelectionControlProps) {
  const isDisabled = state === "disabled";
  const rootClass = [
    "selection-control",
    `selection-control--${size}`,
    `selection-control--${type}`,
    `selection-control--${state}`,
    checked ? "is-checked" : "is-unchecked",
    !text ? "selection-control--no-text" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={rootClass} aria-disabled={isDisabled}>
      <input
        className="selection-control__native"
        type={type}
        checked={checked}
        name={name}
        disabled={isDisabled}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="selection-control__box" aria-hidden="true">
        {checked && type === "checkbox" ? (
          <img src={checkIcon} alt="" className="selection-control__check" />
        ) : null}
        {checked && type === "radio" ? <span className="selection-control__dot" /> : null}
      </span>
      {text ? <span className="selection-control__label">{label}</span> : null}
    </label>
  );
}
