import portrait from '../assets/portrait.jpg';
import useOpenStatus from '../hooks/useOpenStatus';
import { PHONE_DISPLAY } from '../data';

export default function Hero() {
  const { open, closesAt } = useOpenStatus();

  return (
    <div className="wrap">
      <div className="hero">
        <div>
          <div className={`status ${open ? 'on' : ''}`}>
            <i />
            <span>{open ? `Отворено сега до ${closesAt}:00` : 'Затворено в момента'}</span>
          </div>
          <h1>Фризьорски салон в Асеновград</h1>
          <p>Подстригване, боя и прически, съобразени с вашата коса и с вашия ден.</p>
          <div className="cta">
            <a className="btn" href="#rezervaciya">Запазете час</a>
            <a className="btn ghost" href={`tel:+359897617494`}>{PHONE_DISPLAY}</a>
          </div>
        </div>
        <div className="photo">
          <img src={portrait} width="1000" height="990" fetchPriority="high"
               alt="Фризьор с ножици и гребен – фризьорски салон Нури, Асеновград" />
        </div>
      </div>
    </div>
  );
}
