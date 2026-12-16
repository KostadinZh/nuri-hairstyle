import { useState } from 'react';
import { BOOKING_OPTIONS, PHONE_INTL } from '../data';

// Часове на всеки 30 минути; в събота се затваря в 16:00, иначе в 19:00
const SLOTS = [];
for (let h = 10; h < 19; h++) SLOTS.push(`${h}:00`, `${h}:30`);

const pad = (n) => String(n).padStart(2, '0');
const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const dayOf = (iso) => (iso ? new Date(`${iso}T12:00`).getDay() : -1);

export default function Booking() {
  const [form, setForm] = useState({ name: '', service: BOOKING_OPTIONS[0], date: '', time: '10:00', note: '' });
  const [error, setError] = useState('');
  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const day = dayOf(form.date);
  const closing = day === 6 ? 16 * 60 : 19 * 60;
  const slots = SLOTS.filter((t) => {
    const [h, m] = t.split(':');
    return Number(h) * 60 + Number(m) < closing;
  });
  const time = slots.includes(form.time) ? form.time : slots[0];

  const date = form.date ? form.date.split('-').reverse().join('.') : '…';
  const note = form.note.trim();
  const message =
    `Здравейте! Казвам се ${form.name.trim() || '…'} и искам да запазя час за ` +
    `${form.service.toLowerCase()} на ${date} в ${time} ч.${note ? ' ' + note : ''}`;
  const text = encodeURIComponent(message);

  const validate = () => {
    if (!form.name.trim()) return 'Моля, въведете името си.';
    if (!form.date) return 'Моля, изберете дата.';
    if (day === 0) return 'Неделя е почивен ден. Изберете друга дата.';
    return '';
  };
  // Блокира изпращането, ако формата не е попълнена правилно
  const guard = (e) => {
    const problem = validate();
    setError(problem);
    if (problem) e.preventDefault();
  };

  return (
    <section id="rezervaciya">
      <div className="wrap book">
        <div>
          <h2>Запазете час</h2>
          <p className="lead">
            Попълнете формата и изпратете заявката по WhatsApp или SMS. Салонът ще потвърди часа.
          </p>
        </div>
        <form noValidate onSubmit={(e) => e.preventDefault()}>
          <div className="row">
            <label>Име
              <input value={form.name} onChange={update('name')} autoComplete="name" required />
            </label>
            <label>Услуга
              <select value={form.service} onChange={update('service')}>
                {BOOKING_OPTIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          </div>
          <div className="row">
            <label>Дата
              <input type="date" min={todayIso()} value={form.date} onChange={update('date')} required />
            </label>
            <label>Час
              <select value={time} onChange={update('time')}>
                {slots.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </div>
          <label>Бележка (по желание)
            <textarea rows="2" value={form.note} onChange={update('note')} />
          </label>
          <p id="prev">{message}</p>
          <p id="err" role="alert">{error}</p>
          <div className="send">
            <a className="btn" href={`https://wa.me/${PHONE_INTL}?text=${text}`} target="_blank" rel="noopener" onClick={guard}>
              Изпрати по WhatsApp
            </a>
            <a className="btn ghost" href={`sms:+${PHONE_INTL}?&body=${text}`} onClick={guard}>
              Изпрати по SMS
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
