import { useState } from 'react';

const LINKS = [
  ['#uslugi', 'Услуги'],
  ['#salona', 'Салонът'],
  ['#kontakti', 'Контакти'],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="Нури – начало">Нури</a>
        <button id="mb" aria-expanded={menuOpen} aria-controls="nav" onClick={() => setMenuOpen(!menuOpen)}>
          Меню
        </button>
        <nav id="nav" className={menuOpen ? 'open' : ''} aria-label="Основна навигация">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={close}>{label}</a>
          ))}
          <a className="btn" href="tel:+359897617494" onClick={close}>Обадете се: 089 761 7494</a>
        </nav>
      </div>
    </header>
  );
}
