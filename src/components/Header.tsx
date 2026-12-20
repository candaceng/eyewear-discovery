import { clinic } from '../config';
export function Header({ reset }: { reset: () => void }) {
  return (
    <header>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          reset();
        }}
        className="logo"
      >
        ◉ {clinic.name}
        <small>{clinic.subtitle}</small>
      </a>
      <span className="header-note">YOUR EYEWEAR, EXPLAINED</span>
      <button className="quiet" onClick={reset}>
        Exit & restart
      </button>
    </header>
  );
}
