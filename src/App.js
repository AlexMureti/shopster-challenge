import React, { useState } from "react";
import Header from "./components/Header";
import ShoppingList from "./components/ShoppingList";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);  // No 'i'

  function onDarkModeClick() {
    setIsDarkMode((prev) => !prev);
  }

  const appClass = isDarkMode ? "App dark" : "App light";

  return (
    <div className={appClass}>
      <Header isDarkMode={isDarkMode} onDarkModeClick={onDarkModeClick} />
      <ShoppingList />
    </div>
  );
}

export default App;