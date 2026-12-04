import { useEffect, useRef, useState } from 'react';

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  function start() {
    if (intervalRef.current !== null) return;

    intervalRef.current = window.setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);
  }

  function stop() {
    if (intervalRef.current === null) return;

    window.clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  function reset() {
    stop();
    setSeconds(0);
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-teal-700">
        E. Stopwatch
      </h2>

      <p className="mb-4 text-3xl font-bold text-slate-800">
        {seconds} seconds
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={start}
          className="rounded-lg bg-green-600 px-4 py-2 text-white"
        >
          Start
        </button>

        <button
          onClick={stop}
          className="rounded-lg bg-orange-500 px-4 py-2 text-white"
        >
          Stop
        </button>

        <button
          onClick={reset}
          className="rounded-lg bg-red-600 px-4 py-2 text-white"
        >
          Reset
        </button>
      </div>
    </section>
  );
}

export default Stopwatch;
