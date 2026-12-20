import content from '../content/education.json';
import type { Answers } from '../recommendations/engine';
export function Questionnaire({
  step,
  answers,
  toggle,
  setStep,
}: {
  step: number;
  answers: Answers;
  toggle: (id: string, value: string) => void;
  setStep: (step: number) => void;
}) {
  return (
    <section className="panel narrow">
      <span className="eyebrow">YOUR EVERYDAY · {step + 1} OF 3</span>
      <div className="progress">
        <i style={{ width: `${((step + 1) / 3) * 100}%` }} />
      </div>
      <h1>{content.questions[step].title}</h1>
      <p>{content.questions[step].hint}</p>
      <div className="choices">
        {content.questions[step].options.map((o) => (
          <button
            key={o}
            aria-pressed={(answers[content.questions[step].id] || []).includes(o)}
            onClick={() => toggle(content.questions[step].id, o)}
          >
            {o}
            <span>
              {(answers[content.questions[step].id] || []).includes(o) ? '✓' : '+'}
            </span>
          </button>
        ))}
      </div>
      <nav>
        <button className="secondary" onClick={() => setStep(step - 1)}>
          Back
        </button>
        <button className="quiet" onClick={() => setStep(step + 1)}>
          Skip
        </button>
        <button onClick={() => setStep(step + 1)}>Continue →</button>
      </nav>
    </section>
  );
}
