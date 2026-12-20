import { useState } from 'react';
import { clinic } from '../config';
import content from '../content/education.json';
export function LensExplorer() {
  const [lens, setLens] = useState('Progressive');
  const [distance, setDistance] = useState(50);
  return (
    <>
      <h2>Explore your viewing zones</h2>
      <p>Choose a design, then move between everyday viewing distances.</p>
      <div className="chips">
        {clinic.availableLenses.map((l) => (
          <button
            className="secondary"
            aria-pressed={lens === l}
            key={l}
            onClick={() => setLens(l)}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="lens-layout">
        <div className={'lens-diagram ' + lens.toLowerCase().replace(' ', '-')}>
          <span>Distance</span>
          {lens !== 'Single vision' && (
            <>
              <span>Intermediate</span>
              <span>Near</span>
            </>
          )}
          <div className="sight" style={{ top: `${15 + distance * 0.65}%` }}>
            ↔
          </div>
        </div>
        <div>
          <h3>{lens}</h3>
          <p>{content.lenses[lens as keyof typeof content.lenses]}</p>
          <label>
            Explore position:{' '}
            {distance < 33 ? 'upper' : distance < 66 ? 'middle' : 'lower'} lens
            <input
              type="range"
              min="0"
              max="100"
              value={distance}
              onChange={(e) => setDistance(+e.target.value)}
            />
          </label>
        </div>
      </div>
      <p className="notice">
        Illustrative zones only. Shapes and sizes are not to scale. This is an educational
        approximation, not a simulation of your prescription. Single vision has one
        viewing distance; other designs vary.
      </p>
    </>
  );
}
