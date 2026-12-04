
import { useState } from 'react';
import useDebounce from '../hooks/useDebounce';

function DebounceDemo() {
  const [search, setSearch] = useState('');

  const debouncedSearch = useDebounce(search, 500);

  return (
    <section className="demo-card">
      <h2>2. useDebounce</h2>

      <input
        type="text"
        placeholder="Type something..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Live value: {search}</p>

      <p>Debounced value: {debouncedSearch}</p>
    </section>
  );
}

export default DebounceDemo;
