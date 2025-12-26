import { useState } from "react";
import TypingBox from "./components/TypingBox";
import Keyboard from "./components/Keyboard";
import Stats from "./components/Stats";
import Timer from "./components/Timer";
import "./App.css";

const KEYS = ["a", "s", "d", "f", "j", "k", "l", ";"];

function getRandomKey() {
  return KEYS[Math.floor(Math.random() * KEYS.length)];
}

function App() {
  const [currentKey, setCurrentKey] = useState(getRandomKey());
  const [totalKeys, setTotalKeys] = useState(0);
  const [correctKeys, setCorrectKeys] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const handleKeyPress = key => {
    if (isFinished) return; // 🔴 STOP typing after time ends

    if (!isRunning) setIsRunning(true);

    setTotalKeys(prev => prev + 1);

    if (key === currentKey) {
      setCorrectKeys(prev => prev + 1);
      setCurrentKey(getRandomKey());
    }
  };

  return (
    <div className="app">
      <h1>Touch Typing Trainer</h1>

      <Stats total={totalKeys} correct={correctKeys} />
      <Timer
        isRunning={isRunning}
        onFinish={() => setIsFinished(true)}
      />
      <TypingBox
        onKeyPress={handleKeyPress}
        disabled={isFinished}
      />
      <Keyboard currentKey={currentKey} />
    </div>
  );
}

export default App;
