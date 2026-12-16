import { SERVICES, PHONE_DISPLAY } from '../data';

export default function Services() {
  return (
    <section id="uslugi">
      <div className="wrap">
        <h2>Услуги</h2>
        <p className="lead">
          Всичко за косата на едно място. Преди всяка услуга обсъждаме какво искате и какво подхожда на вас.
        </p>
        <ul className="svc">
          {SERVICES.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <p className="note">За актуални цени и свободни часове се обадете на {PHONE_DISPLAY}.</p>
      </div>
    </section>
  );
}
