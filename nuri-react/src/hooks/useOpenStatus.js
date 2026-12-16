import { useEffect, useState } from 'react';
import { OPEN_MINUTES, closeMinutes } from '../data';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Текущ ден и час по българско време, независимо от часовата зона на посетителя
function readStatus() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Sofia', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false,
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  const day = DAY_NAMES.indexOf(get('weekday'));
  const minutes = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
  const end = closeMinutes(day);
  return { day, open: day !== 0 && minutes >= OPEN_MINUTES && minutes < end, closesAt: end / 60 };
}

export default function useOpenStatus() {
  const [status, setStatus] = useState(readStatus);
  useEffect(() => {
    const id = setInterval(() => setStatus(readStatus()), 60000);
    return () => clearInterval(id);
  }, []);
  return status;
}
