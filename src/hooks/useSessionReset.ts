import { useEffect } from 'react';
export function useSessionReset(reset: () => void, seconds: number) {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const renew = () => {
      clearTimeout(timer);
      timer = setTimeout(reset, seconds * 1000);
    };
    const events = ['pointerdown', 'keydown', 'input'];
    events.forEach((e) => window.addEventListener(e, renew));
    renew();
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, renew));
    };
  }, [reset, seconds]);
}
