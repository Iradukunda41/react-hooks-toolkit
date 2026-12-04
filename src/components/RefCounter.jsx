import { useRef, useState } from 'react';

function RefCounter() {
  const clicksRef = useRef(0);
  const [shown, setShown] = useState(0);

  function recordClick() {
    clicksRef.current += 1;
    console.log('Recorded clicks:', clicksRef.current);
  }

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-teal-700">
        A. useRef Counter
      </h2>

      <p className="mb-4 text-slate-600">Displayed count: {shown}</p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={recordClick}
          className="rounded-lg bg-teal-600 px-4 py-2 text-white"
        >
          Record Click
        </button>

        <button
          onClick={() => setShown(clicksRef.current)}
          className="rounded-lg bg-slate-700 px-4 py-2 text-white"
        >
          Show Count
        </button>
      </div>
    </section>
  );
}

export default RefCounter;
