import Button from "./Button";
import "./BottomCtaBar.css";

type BottomCtaBarProps = {
  className?: string;
  description?: string;
  iconAlt?: string;
  iconSrc?: string;
  primaryButtonClassName?: string;
  primaryLabel: string;
  onPrimaryClick?: () => void;
  secondaryButtonClassName?: string;
  secondaryLabel?: string;
  onSecondaryClick?: () => void;
  sticky?: boolean;
  title?: string;
};

export default function BottomCtaBar({
  className = "",
  description,
  iconAlt = "",
  iconSrc,
  primaryButtonClassName = "",
  primaryLabel,
  onPrimaryClick,
  secondaryButtonClassName = "",
  secondaryLabel,
  onSecondaryClick,
  sticky = false,
  title
}: BottomCtaBarProps) {
  const rootClass = ["bottom-cta-bar", sticky ? "is-sticky" : "", className].filter(Boolean).join(" ");

  return (
    <section className={rootClass}>
      {title || description || iconSrc ? (
        <div className="bottom-cta-bar__copy-wrap">
          {iconSrc ? (
            <span className="bottom-cta-bar__icon-wrap" aria-hidden="true">
              <img src={iconSrc} alt={iconAlt} className="bottom-cta-bar__icon" />
            </span>
          ) : null}
          <div className="bottom-cta-bar__copy">
            {title ? <h3 className="bottom-cta-bar__title">{title}</h3> : null}
            {description ? <p className="bottom-cta-bar__description">{description}</p> : null}
          </div>
        </div>
      ) : (
        <span className="bottom-cta-bar__spacer" aria-hidden="true" />
      )}

      <div className="bottom-cta-bar__actions">
        {secondaryLabel ? (
          <button type="button" className={["bottom-cta-bar__secondary", secondaryButtonClassName].filter(Boolean).join(" ")} onClick={onSecondaryClick}>
            {secondaryLabel}
          </button>
        ) : null}
        <Button
          className={["bottom-cta-bar__primary", primaryButtonClassName].filter(Boolean).join(" ")}
          label={primaryLabel}
          size="md"
          style="fill"
          state="default"
          onClick={onPrimaryClick}
        />
      </div>
    </section>
  );
}
