/**
 * Top header showing the app name and tagline.
 *
 * Author: E.W.
 */

interface AppHeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function AppHeader({ theme, onToggleTheme }: AppHeaderProps) {
  const isDark = theme === "dark";

  return (
    <header className="app-header">
      <div className="app-brand">
        <span className="app-logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" role="img">
            <path d="M7 3.75h7.2L18 7.55v6.2" />
            <path d="M14 3.75v4h4" />
            <path d="M8.5 11h4" />
            <path d="M8.5 14h2.2" />
            <circle cx="15" cy="16" r="2.3" />
            <path d="m16.7 17.7 2.05 2.05" />
          </svg>
        </span>
        <h1 className="app-title">Casefile</h1>
      </div>
      <button
        type="button"
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      >
        {isDark ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2.2" />
            <path d="M12 19.3v2.2" />
            <path d="m4.55 4.55 1.55 1.55" />
            <path d="m17.9 17.9 1.55 1.55" />
            <path d="M2.5 12h2.2" />
            <path d="M19.3 12h2.2" />
            <path d="m4.55 19.45 1.55-1.55" />
            <path d="m17.9 6.1 1.55-1.55" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.25 14.35A7.5 7.5 0 0 1 9.65 3.75a8.2 8.2 0 1 0 10.6 10.6Z" />
          </svg>
        )}
        {isDark ? "Light" : "Dark"}
      </button>
    </header>
  );
}
