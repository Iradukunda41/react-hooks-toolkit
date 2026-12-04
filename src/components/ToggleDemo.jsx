
import useToggle from '../hooks/useToggle';

function ToggleDemo() {
  const [isOn, toggle] = useToggle(false);

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-teal-700">
        1. useToggle
      </h2>

      <p className="mb-4 text-slate-600">
        Status: <span className="font-semibold text-slate-900">
          {isOn ? 'ON' : 'OFF'}
        </span>
      </p>

      <button
        onClick={toggle}
        className="rounded-lg bg-teal-600 px-5 py-2 text-white transition hover:bg-teal-700"
      >
        {isOn ? 'Turn OFF' : 'Turn ON'}
      </button>
    </section>
  );
}

export default ToggleDemo;
