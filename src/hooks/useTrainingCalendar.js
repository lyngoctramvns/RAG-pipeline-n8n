import { useMemo } from 'react';

// Seeds placeholder history for days before today so the calendar isn't
// empty on first load. Replace this with a real query against your n8n /
// database usage log once that's wired up — this is deterministic per day
// so it doesn't reshuffle on every render.
function seedHistory(year, month, todayDate) {
  const history = {};
  for (let d = 1; d < todayDate; d++) {
    const date = new Date(year, month, d);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    // Simple deterministic pseudo-randomness so it's stable across renders.
    const pseudoRandom = ((year * 31 + month * 7 + d * 13) % 10) / 10;
    history[d] = isWeekend ? false : pseudoRandom > 0.3;
  }
  return history;
}

export function useTrainingCalendar(trainedToday) {
  const today = useMemo(() => new Date(), []);
  const year = today.getFullYear();
  const month = today.getMonth();
  const todayDate = today.getDate();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDow = new Date(year, month, 1).getDay();

  const history = useMemo(() => seedHistory(year, month, todayDate), [year, month, todayDate]);

  const days = useMemo(() => {
    const list = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = d === todayDate;
      const isFuture = d > todayDate;
      const trained = isFuture ? null : isToday ? trainedToday : !!history[d];
      list.push({ day: d, isToday, isFuture, trained });
    }
    return list;
  }, [daysInMonth, todayDate, trainedToday, history]);

  const streak = useMemo(() => {
    let count = 0;
    for (let d = todayDate; d >= 1; d--) {
      const trained = d === todayDate ? trainedToday : !!history[d];
      if (!trained) break;
      count++;
    }
    return count;
  }, [todayDate, trainedToday, history]);

  const trainedCount = days.filter(d => d.trained).length;
  const pastDaysSoFar = days.filter(d => !d.isFuture).length;

  return { days, firstDow, streak, trainedCount, pastDaysSoFar, today };
}
