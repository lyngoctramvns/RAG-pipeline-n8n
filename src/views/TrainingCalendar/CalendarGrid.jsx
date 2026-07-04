import React from 'react';

const DOWS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarGrid({ days, firstDow }) {
  return (
    <div className="cal-grid">
      {DOWS.map(d => <div className="cal-dow" key={d}>{d}</div>)}

      {Array.from({ length: firstDow }).map((_, i) => (
        <div className="cal-cell empty" key={`empty-${i}`}></div>
      ))}

      {days.map(({ day, isToday, isFuture, trained }) => {
        const classes = ['cal-cell'];
        if (isFuture) classes.push('future');
        if (trained) classes.push('trained');
        if (isToday) classes.push('today');
        return (
          <div className={classes.join(' ')} key={day}>
            <span className="dnum">{day}</span>
            {trained && <span className="dcheck"></span>}
          </div>
        );
      })}
    </div>
  );
}
