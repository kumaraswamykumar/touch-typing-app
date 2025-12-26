import { useEffect, useState } from "react";
import "./Timer.css";

function Timer({ isRunning, onFinish }) {
  const [time, setTime] = useState(300);

  useEffect(() => {
    if (!isRunning || time === 0) return;

    const timer = setInterval(() => {
      setTime(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, time]);

  useEffect(() => {
    if (time === 0) {
      onFinish(); // 🔔 notify App
    }
  }, [time, onFinish]);

  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  return (
    <div className="timer">
      Time Left: {minutes}:{seconds}
    </div>
  );
}

export default Timer;
