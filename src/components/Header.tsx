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
        <span className="brand-mark" aria-hidden="true">
          ◉
        </span>
        <span>
          {clinic.name}
          <small>{clinic.subtitle}</small>
        </span>
      </a>
      <span className="header-note">YOUR EYEWEAR, EXPLAINED</span>
      <button className="quiet" onClick={reset}>
        Exit & restart
      </button>
    </header>
  );
}
