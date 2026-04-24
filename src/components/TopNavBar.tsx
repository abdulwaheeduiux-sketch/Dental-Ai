import logoGravize from "../assets/logo-gravize.svg";
import notificationIcon from "../assets/Icons/Notification.svg";
import defaultAvatar from "../assets/Icons/User-1.svg";
import "./TopNavBar.css";

type TopNavBarProps = {
  userName?: string;
  avatarSrc?: string;
  showNotificationButton?: boolean;
  onNotificationClick?: () => void;
  className?: string;
};

export default function TopNavBar({
  userName = "Dr. Sarah",
  avatarSrc = defaultAvatar,
  showNotificationButton = false,
  onNotificationClick,
  className = ""
}: TopNavBarProps) {
  const rootClass = ["top-nav-bar", className].filter(Boolean).join(" ");

  return (
    <header className={rootClass}>
      <img src={logoGravize} alt="Gravize" className="top-nav-bar__logo" />

      <div className="top-nav-bar__right">
        {showNotificationButton ? (
          <button
            type="button"
            className="top-nav-bar__icon-btn"
            aria-label="Notifications"
            onClick={onNotificationClick}
          >
            <img src={notificationIcon} alt="" className="top-nav-bar__icon" aria-hidden="true" />
          </button>
        ) : null}

        <div className="top-nav-bar__profile-pill">
          <img src={avatarSrc} alt={userName} className="top-nav-bar__avatar" />
          <span className="top-nav-bar__name">{userName}</span>
        </div>
      </div>
    </header>
  );
}
