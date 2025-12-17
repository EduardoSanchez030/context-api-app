import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

export default function ContentComponent() {
  const [theme, toggleTheme] = useContext(ThemeContext);

  return (
    <div>
      Current Theme {theme}
      <buton onClick={toggleTheme}>Toggle Theme</buton>
    </div>
  );
}
