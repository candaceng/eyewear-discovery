import { EducationalModule } from '../modules/EducationalModule';
import type { Recommendation } from '../recommendations/engine';
export function Explore({
  recommendations,
  active,
  visited,
  open,
  setActive,
  setStep,
}: {
  recommendations: Recommendation[];
  active: string;
  visited: string[];
  open: (id: string) => void;
  setActive: (id: string) => void;
  setStep: (step: number) => void;
}) {
  return (
    <>
      <span className="eyebrow">YOUR PERSONAL EXPLORATION</span>
      <h1>A clearer view of your options.</h1>
      <p>
        Explore these short guides. Your answers help choose the order; they do not
        determine which lenses you need.
      </p>
      {active ? (
        <section className="panel">
          <button className="quiet" onClick={() => setActive('')}>
            ← All guides
          </button>
          <EducationalModule id={active} />
          <button onClick={() => setActive('')}>Done with this guide ✓</button>
        </section>
      ) : (
        <div className="module-grid">
          {recommendations.map(({ topic, reasons }) => (
            <article className="panel" key={topic.id}>
              <span className="eyebrow">
                {Math.max(1, Math.ceil(topic.seconds / 60))}{' '}
                {topic.seconds > 60 ? 'MINUTES' : 'MINUTE'}
              </span>
              <h2>{topic.title}</h2>
              <p>{topic.description}</p>
              <small>
                {reasons.length
                  ? 'Suggested because you selected ' + reasons.join(', ')
                  : 'A useful introduction to eyewear'}
              </small>
              <button onClick={() => open(topic.id)}>
                {visited.includes(topic.id) ? 'Explore again' : 'Explore guide'} →
              </button>
            </article>
          ))}
        </div>
      )}
      <nav>
        <button
          className="secondary"
          onClick={() => {
            setActive('');
            setStep(2);
          }}
        >
          Back to questions
        </button>
        <button
          onClick={() => {
            setActive('');
            setStep(4);
          }}
        >
          My discussion summary →
        </button>
      </nav>
    </>
  );
}
