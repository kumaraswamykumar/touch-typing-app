import "./Keyboard.css";

const KEYS = ["a", "s", "d", "f", "j", "k", "l", ";"];

function Keyboard({ currentKey }) {
  return (
    <div className="keyboard">
      {KEYS.map(key => (
        <div
          key={key}
          className={`key ${key === currentKey ? "active" : ""}`}
        >
          {key.toUpperCase()}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;
