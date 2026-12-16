import { PHONE_DISPLAY } from '../data';

export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <span>© 2026 Нури – фризьорски салон, Асеновград</span>
          <span>ул. „Васил Петлешков“ 13</span>
        </div>
      </footer>
      {/* Бутон за обаждане, залепен най-долу на телефон */}
      <div className="bar">
        <a className="btn" href="tel:+359897617494">Обадете се: {PHONE_DISPLAY}</a>
      </div>
    </>
  );
}
