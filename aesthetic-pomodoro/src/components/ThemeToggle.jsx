const themes = [
  { id: "midnight-rose", label: "Midnight Rose" },
  { id: "blue-hour", label: "Blue Hour" },
  { id: "paper-wine", label: "Paper & Wine" },
];

const ThemeToggle = ({ theme, setTheme }) => {
  return (
    <div className="themes">
      {themes.map((t) => (
        <button
          key={t.id}
          className={theme === t.id ? "active" : ""}
          onClick={() => setTheme(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
};

export default ThemeToggle;
