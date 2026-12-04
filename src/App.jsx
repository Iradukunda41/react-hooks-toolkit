import { useState } from 'react';
import Timer from './components/Timer.jsx';
import WindowWidth from './components/WindowWidth.jsx';
import UserDetails from './components/UserDetails.jsx';

export default function App() {
  const [showLiveWidgets, setShowLiveWidgets] = useState(true);

  return (
    <main className="page">
      <header className="hero">
        <span className="eyebrow">WEEK 8 · DAY 2</span>
        <h1>Safe Effects <span>Dashboard</span></h1>
        <p>Practice cleanup, dependencies, stale closures and request cancellation.</p>
      </header>

      <section className="panel control-panel">
        <div>
          <h2>Live widgets</h2>
          <p>Hide these widgets to unmount them and run their cleanup functions.</p>
        </div>
        <button
          className="button"
          type="button"
          onClick={() => setShowLiveWidgets((visible) => !visible)}
        >
          {showLiveWidgets ? 'Hide widgets' : 'Show widgets'}
        </button>
      </section>

      {showLiveWidgets && (
        <section className="widget-grid">
          <Timer />
          <WindowWidth />
        </section>
      )}

      <UserDetails />

      <section className="panel explanation">
        <h2>What to observe</h2>
        <ul>
          <li>The timer increases every second and stops when hidden.</li>
          <li>The window width changes when you resize the browser.</li>
          <li>Changing users cancels the previous fetch request.</li>
          <li>In development, StrictMode runs an extra setup and cleanup check.</li>
        </ul>
      </section>

      <footer>React Effects &amp; Lifecycle · Safe Effects Dashboard</footer>
    </main>
  );
}
