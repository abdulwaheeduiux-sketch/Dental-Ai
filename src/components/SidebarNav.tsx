import "./SidebarNav.css";
import dashboardIconAsset from "../assets/Icons/Dashboard.svg";
import interviewsIconAsset from "../assets/Icons/Users.svg";
import questionsIconAsset from "../assets/Icons/Chat.svg";
import resourcesIconAsset from "../assets/Icons/file-text-multiple.svg";

export type SidebarNavVariant =
  | "Dashboard"
  | "My Interviews"
  | "Questions Bank"
  | "Resource Library"
  | "Default";

type SidebarNavItemKey = "dashboard" | "interviews" | "questions" | "resources";

type SidebarNavItem = {
  key: SidebarNavItemKey;
};

type SidebarNavProps = {
  variant?: SidebarNavVariant;
  onSelect?: (item: SidebarNavItemKey) => void;
  className?: string;
};

const SIDEBAR_ITEMS: SidebarNavItem[] = [
  { key: "dashboard" },
  { key: "interviews" },
  { key: "questions" },
  { key: "resources" }
];

function getIcon(key: SidebarNavItemKey) {
  if (key === "dashboard") return dashboardIconAsset;
  if (key === "interviews") return interviewsIconAsset;
  if (key === "questions") return questionsIconAsset;
  return resourcesIconAsset;
}

function getActiveKey(variant: SidebarNavVariant): SidebarNavItemKey | null {
  if (variant === "Dashboard") return "dashboard";
  if (variant === "My Interviews") return "interviews";
  if (variant === "Questions Bank") return "questions";
  if (variant === "Resource Library") return "resources";
  return null;
}

function getLabel(item: SidebarNavItemKey) {
  if (item === "questions") return "Questions\nBank";
  if (item === "resources") return "Resource\nLibrary";
  if (item === "interviews") return "My Interviews";
  return "Dashboard";
}

export default function SidebarNav({
  variant = "Default",
  onSelect,
  className = ""
}: SidebarNavProps) {
  const activeKey = getActiveKey(variant);
  const rootClass = ["sidebar-nav", className].filter(Boolean).join(" ");

  return (
    <nav className={rootClass} aria-label="Sidebar Navigation">
      {SIDEBAR_ITEMS.map((item) => {
        const isActive = activeKey === item.key;
        const itemClass = ["sidebar-nav__item", isActive ? "is-active" : ""].filter(Boolean).join(" ");

        return (
          <button
            key={item.key}
            type="button"
            className={itemClass}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onSelect?.(item.key)}
          >
            <span className="sidebar-nav__icon-wrap">
              <img src={getIcon(item.key)} alt="" aria-hidden="true" className="sidebar-nav__icon-image" />
            </span>
            <span className="sidebar-nav__label">
              {getLabel(item.key).split("\n").map((line) => (
                <span key={`${item.key}-${line}`} className="sidebar-nav__label-line">
                  {line}
                </span>
              ))}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
