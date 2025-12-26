import { useEffect, useState } from "react";
import "./TypingBox.css";

function TypingBox({ onKeyPress, disabled }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (!disabled) {
      document.getElementById("typing-input").focus();
    }
  }, [disabled]);

  const handleKeyDown = e => {
    if (disabled) return;

    const key = e.key.toLowerCase();

    if ("asdfjkl;".includes(key)) {
      setValue(prev => prev + key);  // ✅ show typed letter
      onKeyPress(key);
    }
  };

  return (
    <input
      id="typing-input"
      className="typing-box"
      value={value}
      disabled={disabled}
      placeholder={disabled ? "Time's up!" : "Start typing..."}
      onKeyDown={handleKeyDown}
      readOnly
    />
  );
}

export default TypingBox;
