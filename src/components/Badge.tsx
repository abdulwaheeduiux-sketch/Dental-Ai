import type { ReactNode } from "react";
import "./Badge.css";
import arrowUpIconAsset from "../assets/Icons/long-arrow-up.svg";

export type BadgeSize = "sm" | "md" | "lg";
export type BadgeColor = "gray" | "primary" | "error" | "warning" | "success" | "info" | "dark";
export type BadgeStyle = "light" | "solid" | "simple";
export type BadgeIcon = "none" | "left" | "right";

export type BadgeProps = {
  label?: string;
  size?: BadgeSize;
  color?: BadgeColor;
  style?: BadgeStyle;
  icon?: BadgeIcon;
  background?: boolean;
  iconNode?: ReactNode;
  className?: string;
};

function ArrowUpIcon() {
  return <img src={arrowUpIconAsset} alt="" className="badge__icon-image" aria-hidden="true" />;
}

export default function Badge({
  label = "Label",
  size = "sm",
  color = "primary",
  style = "light",
  icon = "none",
  background,
  iconNode,
  className = ""
}: BadgeProps) {
  const hasBackground = background ?? style !== "simple";
  const classes = [
    "badge",
    `badge--${size}`,
    `badge--${style}`,
    `badge--${color}`,
    `badge--icon-${icon}`,
    hasBackground ? "badge--with-bg" : "badge--without-bg",
    className
  ]
    .filter(Boolean)
    .join(" ");

  const computedIcon = iconNode ?? <ArrowUpIcon />;
  const showLeft = icon === "left";
  const showRight = icon === "right";

  return (
    <span className={classes}>
      {showLeft ? <span className="badge__icon">{computedIcon}</span> : null}
      <span className="badge__label">{label}</span>
      {showRight ? <span className="badge__icon">{computedIcon}</span> : null}
    </span>
  );
}
