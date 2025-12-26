import "./Stats.css";

function Stats({ total, correct }) {
  const accuracy =
    total === 0 ? 0 : ((correct / total) * 100).toFixed(2);

  return (
    <div className="stats">
      <div>Keys Pressed: {total}</div>
      <div>Accuracy: {accuracy}%</div>
    </div>
  );
}

export default Stats;
