import { useState, useEffect } from "react";
export default function useTimer(seconds) {
  const [time, settime] = useState(seconds);

  useEffect(() => {
    if (time === 0) return;

    const timer = setInterval(() => {
      settime((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [time]);

  const reset = () => settime(seconds);

  return { time, reset };
}
