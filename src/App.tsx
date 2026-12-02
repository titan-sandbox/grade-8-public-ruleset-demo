import { useState } from "react";

export default function App() {
  const [radius, setRadius] = useState(5);
  const circumference = (2 * Math.PI * radius).toFixed(2);
  const area = (Math.PI * radius * radius).toFixed(2);

  return (
    <main className="lab-shell">
      <h1>Circle Explorer (Sandbox Virtual Lab)</h1>
      <p>Adjust the radius slider to explore circumference and area.</p>

      <label className="control">
        <span>Radius: {radius} cm</span>
        <input
          type="range"
          min={1}
          max={12}
          step={1}
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
        />
      </label>

      <svg width="260" height="260" viewBox="0 0 260 260" role="img" aria-label="Circle preview">
        <circle
          cx="130"
          cy="130"
          r={radius * 9}
          fill="#dbeafe"
          stroke="#1d4ed8"
          strokeWidth="3"
        />
        <line x1="130" y1="130" x2={130 + radius * 9} y2="130" stroke="#dc2626" strokeWidth="2" />
      </svg>

      <dl className="metrics">
        <div>
          <dt>Circumference (2πr)</dt>
          <dd>{circumference} cm</dd>
        </div>
        <div>
          <dt>Area (πr²)</dt>
          <dd>{area} cm²</dd>
        </div>
      </dl>
    </main>
  );
}
