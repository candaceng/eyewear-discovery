import type { CSSProperties } from 'react';
import { useState, useCallback } from 'react';
import { clinic } from './config';
import { recommend, type Answers } from './recommendations/engine';
import { useSessionReset } from './hooks/useSessionReset';
import { Header } from './components/Header';
import { Welcome } from './screens/Welcome';
import { Questionnaire } from './screens/Questionnaire';
import { Explore } from './screens/Explore';
import { Summary } from './screens/Summary';
export function App() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<Answers>({});
  const [active, setActive] = useState('');
  const [visited, setVisited] = useState<string[]>([]);
  const reset = useCallback(() => {
    setStep(-1);
    setAnswers({});
    setActive('');
    setVisited([]);
  }, []);
  useSessionReset(reset, clinic.inactivitySeconds);
  const recommendations = recommend(answers, clinic.timeBudget, clinic.enabledModules);
  const open = (id: string) => {
    setActive(id);
    setVisited((v) => (v.includes(id) ? v : [...v, id]));
  };
  const toggle = (id: string, value: string) =>
    setAnswers((a) => ({
      ...a,
      [id]: (a[id] || []).includes(value)
        ? a[id].filter((v) => v !== value)
        : [...(a[id] || []), value],
    }));
  return (
    <div style={{ '--brand': clinic.brandColor } as CSSProperties}>
      <Header reset={reset} />
      <main>
        {step === -1 ? (
          <Welcome setStep={setStep} />
        ) : step < 3 ? (
          <Questionnaire
            step={step}
            answers={answers}
            toggle={toggle}
            setStep={setStep}
          />
        ) : step === 3 ? (
          <Explore
            recommendations={recommendations}
            active={active}
            visited={visited}
            open={open}
            setActive={setActive}
            setStep={setStep}
          />
        ) : (
          <Summary
            recommendations={recommendations}
            visited={visited}
            setStep={setStep}
            reset={reset}
          />
        )}
      </main>
      <footer>
        <span>Education to support a conversation, not a prescription.</span>
        <span>Private by design · Session clears after 3 minutes of inactivity</span>
      </footer>
    </div>
  );
}
