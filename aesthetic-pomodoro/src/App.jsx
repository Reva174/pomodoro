import { useEffect, useState } from "react";
import Timer from "./components/Timer";
import ThemeToggle from "./components/ThemeToggle";
import FontToggle from "./components/FontToggle";
import "./styles/global.css";
import "./styles/themes.css";
import "./styles/ui.css";

const App = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "midnight-rose"
  );
  const [font, setFont] = useState(
    localStorage.getItem("font") || "serif"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-font", font);
    localStorage.setItem("theme", theme);
    localStorage.setItem("font", font);
  }, [theme, font]);

  return (
    <>
      <div className="top-controls">
        <ThemeToggle theme={theme} setTheme={setTheme} />
        <FontToggle font={font} setFont={setFont} />
      </div>
      <Timer />
    </>
  );
};

export default App;
