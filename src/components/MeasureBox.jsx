import { useRef, useState } from 'react';

function MeasureBox() {
  const boxRef = useRef(null);
  const [size, setSize] = useState('Not measured yet');

  function measureBox() {
    const box = boxRef.current;

    if (!box) return;

    const rectangle = box.getBoundingClientRect();

    setSize(
      `${Math.round(rectangle.width)}px × ${Math.round(rectangle.height)}px`
    );
  }

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-teal-700">
        C. Measure Element
      </h2>

      <div
        ref={boxRef}
        className="mb-4 flex h-32 w-full max-w-xs items-center justify-center rounded-lg border-2 border-teal-500 bg-teal-50"
      >
        Measure this box
      </div>

      <button
        onClick={measureBox}
        className="rounded-lg bg-teal-600 px-4 py-2 text-white"
      >
        Measure Box
      </button>

      <p className="mt-3 text-slate-600">
        Size: {size}
      </p>
    </section>
  );
}

export default MeasureBox;
