import logo from '../assets/logo.webp';

export default function About() {
  return (
    <section id="salona">
      <div className="wrap about">
        <img className="logo-card" src={logo} width="1000" height="980" alt="Лого на Nuri Hair Style" loading="lazy" />
        <div>
          <h2>Салонът</h2>
          <p>
            Нури е фризьорски салон в Асеновград, на ул. „Васил Петлешков“ 13, до старото химическо чистене.
          </p>
          <p>
            Елате за подстригване, за нов цвят или за прическа за специален повод. Работим спокойно и без излишна припряност.
          </p>
          <ul className="pts">
            <li>Консултация преди всяка услуга</li>
            <li>Индивидуален подход към всеки тип коса</li>
            <li>Запазване на час онлайн или по телефон</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
