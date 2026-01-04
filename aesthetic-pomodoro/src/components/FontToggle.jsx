const fonts = [
  { id: "serif", label: "Serif" },
  { id: "sans", label: "Sans" },
  { id: "mono", label: "Mono" }
];

const FontToggle = ({ font, setFont }) => {
  return (
    <div className="font-toggle">
      {fonts.map((f) => (
        <button
          key={f.id}
          className={font === f.id ? "active" : ""}
          onClick={() => setFont(f.id)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
};

export default FontToggle;
