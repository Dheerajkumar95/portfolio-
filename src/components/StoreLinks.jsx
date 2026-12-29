import { FaApple, FaGooglePlay } from "react-icons/fa";
import { FiGlobe } from "react-icons/fi";

const small = "flex flex-1 flex-col items-center gap-1 whitespace-nowrap rounded-2xl px-1 py-2 text-xs";
const wide =
  "sm:inline-flex sm:flex-none sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:text-sm side:px-3 side:text-xs";

// Buttons for the app's live website and its page on each store.
// On a phone they sit in one row of small buttons. "compact" keeps that look on every screen.
const StoreLinks = ({ app, compact = false, className = "" }) => {
  const links = [
    [app.web, FiGlobe, "Website"],
    [app.android, FaGooglePlay, "Google Play"],
    [app.ios, FaApple, "App Store"],
  ].filter(([href]) => href);

  if (links.length === 0) return null;
  return (
    <div className={`flex gap-2 ${className}`}>
      {links.map(([href, Icon, label]) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label === "Website" ? `${app.name} website` : `${app.name} on ${label}`}
          className={`${small} ${compact ? "" : wide} bg-white font-semibold text-ink hover:bg-marigold`}
        >
          <Icon className="text-base" aria-hidden="true" /> {label}
        </a>
      ))}
    </div>
  );
};

export default StoreLinks;
