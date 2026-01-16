import { Proposition } from './Proposition';
import { commentary, themes } from '../data/commentary';

export function Ladder({ propositions }) {
  return (
    <div className="ladder">
      <header className="ladder-header">
        <h1>Tractatus Logico-Philosophicus</h1>
        <p className="subtitle">Ludwig Wittgenstein, 1921</p>
        <p className="ladder-intro">
          Seven rungs. Climb from the world to silence.
          <br />
          <span className="hint">Click any proposition to explore its sub-ideas.</span>
        </p>
      </header>

      <div className="theme-legend">
        {Object.entries(themes).map(([key, label]) => (
          <span key={key} className={`theme-tag theme-${key}`}>
            {label}
          </span>
        ))}
      </div>

      <div className="ladder-rungs">
        {propositions.map((prop, index) => {
          const info = commentary[prop.number];
          return (
            <div key={prop.number} className="rung">
              <div className="rung-side left">
                <div className="rung-number">{index + 1}</div>
                {info && (
                  <div
                    className="rung-title"
                    style={{ color: info.color }}
                  >
                    {info.title}
                  </div>
                )}
              </div>

              <div className="rung-content">
                <Proposition
                  node={prop}
                  depth={0}
                  commentary={commentary}
                />
              </div>

              {index < propositions.length - 1 && (
                <div className="rung-connector">
                  <div className="connector-line" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <footer className="ladder-footer">
        <p className="throw-away">
          "My propositions serve as elucidations in the following way: anyone who
          understands me eventually recognizes them as nonsensical, when he has used
          them—as steps—to climb up beyond them. (He must, so to speak, throw away
          the ladder after he has climbed up it.)"
        </p>
        <p className="attribution">— 6.54</p>
      </footer>
    </div>
  );
}
