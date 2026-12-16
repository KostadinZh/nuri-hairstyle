import useOpenStatus from '../hooks/useOpenStatus';
import { HOURS, ADDRESS_LINES, MAPS_URL, PHONE_DISPLAY } from '../data';

export default function Contact() {
  const { day } = useOpenStatus();

  return (
    <section id="kontakti">
      <div className="wrap contact">
        <div>
          <h2>Работно време</h2>
          <ul className="hours" aria-label="Работно време">
            {HOURS.map(({ label, time, days }) => (
              <li key={label} className={days.includes(day) ? 'today' : ''}>
                <span>{label}</span>
                <span>{time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Намерете ни</h2>
          <a className="ph" href="tel:+359897617494">{PHONE_DISPLAY}</a>
          <address>
            {ADDRESS_LINES.map((line, i) => (
              <span key={line}>{line}{i < ADDRESS_LINES.length - 1 && <br />}</span>
            ))}
          </address>
          <a className="btn ghost" href={MAPS_URL} target="_blank" rel="noopener">Отвори в Google Карти</a>
        </div>
      </div>
    </section>
  );
}
