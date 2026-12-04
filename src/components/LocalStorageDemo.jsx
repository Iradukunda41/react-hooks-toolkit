
import useLocalStorage from '../hooks/useLocalStorage';

function LocalStorageDemo() {
  const [name, setName] = useLocalStorage('saved-name', '');

  return (
    <section className="demo-card">
      <h2>3. useLocalStorage</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Saved name: {name || 'No name saved yet'}</p>

      <button onClick={() => setName('')}>
        Clear Name
      </button>
    </section>
  );
}

export default LocalStorageDemo;
