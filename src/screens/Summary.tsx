import type { Recommendation } from '../recommendations/engine';
export function Summary({
  recommendations,
  visited,
  setStep,
  reset,
}: {
  recommendations: Recommendation[];
  visited: string[];
  setStep: (step: number) => void;
  reset: () => void;
}) {
  return (
    <section className="panel narrow">
      <span className="eyebrow">YOUR NEXT CONVERSATION</span>
      <h1>Good questions. Clearer choices.</h1>
      <p>
        You explored {visited.length} guide{visited.length === 1 ? '' : 's'}. You can use
        these questions with your eye care team.
      </p>
      <ul className="summary">
        {recommendations.map(({ topic }) => (
          <li key={topic.id}>
            {topic.id === 'lenses'
              ? 'Which viewing zones could support my usual tasks?'
              : topic.id === 'lifestyle'
                ? 'Would one pair or different pairs suit my daily activities?'
                : 'What fitting, follow-up and warranty services are included?'}
          </li>
        ))}
      </ul>
      <p>
        If you would like, ask to speak with the optician to explore available options.
        There is no obligation to purchase.
      </p>
      <nav>
        <button className="secondary" onClick={() => setStep(3)}>
          Back to guides
        </button>
        <button onClick={reset}>Finish & clear session</button>
      </nav>
    </section>
  );
}
