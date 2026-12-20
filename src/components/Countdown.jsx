import { useState, useEffect } from "react";
import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";

export function Countdown() {
  const text = useText().hero;
  const eventDate = new Date("2027-03-05T09:00:00");
  const [timeLeft, setTimeLeft] = useState({
    d: 0,
    h: 0,
    m: 0,
    s: 0,
  });
  useEffect(() => {
    const update = () => {
      const msLeft = eventDate.getTime() - Date.now();
      if (!(msLeft <= 0)) {
        setTimeLeft({
          d: Math.floor(msLeft / 864e5),
          h: Math.floor((msLeft % 864e5) / 36e5),
          m: Math.floor((msLeft % 36e5) / 6e4),
          s: Math.floor((msLeft % 6e4) / 1e3),
        });
      }
    };
    update();
    const timer = setInterval(update, 1e3);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="flex gap-3 sm:gap-6 justify-center flex-wrap">
      {[
        {
          val: timeLeft.d,
          label: text.days,
          color: COLORS.blue,
        },
        {
          val: timeLeft.h,
          label: text.hours,
          color: COLORS.red,
        },
        {
          val: timeLeft.m,
          label: text.minutes,
          color: COLORS.yellow,
        },
        {
          val: timeLeft.s,
          label: text.seconds,
          color: COLORS.green,
        },
      ].map(({ val, label, color }) => (
        <div key={label} className="flex flex-col items-center">
          <div
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl sm:text-3xl tabular-nums shadow-lg"
            style={{
              background: color,
            }}
          >
            {String(val).padStart(2, "0")}
          </div>
          <span
            className="text-xs mt-2 font-medium"
            style={{
              color: COLORS.darkgray,
            }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
