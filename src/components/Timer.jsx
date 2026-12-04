import { useEffect, useState } from 'react';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log('Timer: setup');

    const intervalId = setInterval(() => {
      setSeconds((currentSeconds) => currentSeconds + 1);
    }, 1000);

    return () => {
      console.log('Timer: cleanup');
      clearInterval(intervalId);
    };
  }, []);

  return (
    <article className="panel widget">
      <span className="number">01</span>
      <h2>One-second timer</h2>
      <p className="large-number">{seconds}</p>
      <p className="muted">seconds elapsed</p>
      <p className="hint">Hide the live widgets to stop this timer.</p>
    </article>
  );
}
