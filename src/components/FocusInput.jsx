import { useRef, useState } from 'react';

function FocusInput() {
  const inputRef = useRef(null);
  const [search, setSearch] = useState('');

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-teal-700">
        B. Focus Input
      </h2>

      <label htmlFor="search" className="mb-2 block font-medium">
        Search
      </label>

      <input
        id="search"
        ref={inputRef}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Enter search term"
        className="mb-3 w-full rounded-lg border p-3"
      />

      <button
        onClick={() => inputRef.current?.focus()}
        className="rounded-lg bg-teal-600 px-4 py-2 text-white"
      >
        Focus Search
      </button>

      <p className="mt-3 text-slate-600">You typed: {search}</p>
    </section>
  );
}

export default FocusInput;
