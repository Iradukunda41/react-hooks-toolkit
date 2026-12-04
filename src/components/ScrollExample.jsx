import { useRef } from 'react';

function ScrollExample() {
  const detailsRef = useRef(null);

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-teal-700">
        C. Scroll to Section
      </h2>

      <button
        onClick={() =>
          detailsRef.current?.scrollIntoView({ behavior: 'smooth' })
        }
        className="rounded-lg bg-teal-600 px-4 py-2 text-white"
      >
        Go to Details
      </button>

      <div className="my-6 flex h-48 items-center justify-center rounded-lg bg-slate-100">
        First Content Section
      </div>

      <div className="mb-6 flex h-48 items-center justify-center rounded-lg bg-slate-200">
        Second Content Section
      </div>

      <div
        ref={detailsRef}
        className="rounded-lg bg-teal-50 p-6"
      >
        <h3 className="font-bold text-teal-700">
          Important Details
        </h3>
        <p>This is the section we scroll to using useRef.</p>
      </div>
    </section>
  );
}

export default ScrollExample;
