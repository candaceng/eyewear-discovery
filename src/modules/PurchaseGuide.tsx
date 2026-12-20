import { useState } from 'react';
import { clinic } from '../config';
export function PurchaseGuide() {
  const [detail, setDetail] = useState('Lens design');
  return (
    <>
      <h2>Understand your eyewear purchase</h2>
      <p>Select a component to see what you can ask about.</p>
      <div className="chips">
        {['Lens design', 'Fitting', 'Customization', 'After-sales'].map((d) => (
          <button
            className="secondary"
            aria-pressed={detail === d}
            key={d}
            onClick={() => setDetail(d)}
          >
            {d}
          </button>
        ))}
      </div>
      <div className="activity">
        <h3>{detail}</h3>
        <p>
          {detail === 'Lens design'
            ? 'Design determines how viewing distances are arranged. Ask which designs are available and how their viewing areas differ.'
            : detail === 'Fitting'
              ? 'Frame position and measurements inform how lenses are fitted. Ask what measurements and adjustments are included.'
              : detail === 'Customization'
                ? 'Some designs offer additional parameters or options. Ask what is being customized and why it may be relevant to you.'
                : 'Ask about adjustments, follow-up visits, care instructions and the exact warranty terms before purchasing.'}
        </p>
      </div>
      <p className="notice">
        Demonstration services: {clinic.services.join(' · ')}. {clinic.warranty}{' '}
        {clinic.promotion} Availability and terms require clinic confirmation.
      </p>
    </>
  );
}
