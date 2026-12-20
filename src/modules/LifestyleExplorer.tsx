import { useState } from 'react';
export function LifestyleExplorer() {
  const [activity, setActivity] = useState('Computer work');
  return (
    <>
      <h2>What does your day look like?</h2>
      <div className="chips">
        {['Computer work', 'Reading', 'Driving', 'Outdoors'].map((a) => (
          <button
            className="secondary"
            aria-pressed={activity === a}
            onClick={() => setActivity(a)}
            key={a}
          >
            {a}
          </button>
        ))}
      </div>
      <div className="activity">
        <span className="eyebrow">{activity}</span>
        <h3>
          {activity === 'Computer work'
            ? 'Comfort at your working distance'
            : activity === 'Reading'
              ? 'Make room for close-up moments'
              : activity === 'Driving'
                ? 'Keep the road in focus'
                : 'Consider light and your surroundings'}
        </h3>
        <p>
          {activity === 'Computer work'
            ? 'Tell your optician how far your screen sits and whether you switch between screens and paper. Ask how office and general-purpose designs differ.'
            : activity === 'Reading'
              ? 'Share your usual reading distance. Ask how single-vision reading, bifocal and progressive viewing areas differ.'
              : activity === 'Driving'
                ? 'Discuss distance vision and your driving needs with your optometrist. Office lenses are not intended for driving.'
                : 'Ask your eye care team about sun protection and eyewear suited to your outdoor activities.'}
        </p>
      </div>
      <p>
        These are conversation starters. Your eye care professional assesses suitability.
      </p>
    </>
  );
}
