import portrait from '../assets/portrait.jpg';
import useOpenStatus from '../hooks/useOpenStatus';
import { MAPS_URL } from '../data';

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
          <div className="cta desktop-cta">
            <a className="btn ghost" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Вижте ни на картата</a>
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
