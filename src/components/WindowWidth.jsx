import { useEffect, useState } from 'react';

export default function WindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    console.log('Window width listener: setup');
    window.addEventListener('resize', handleResize);

    return () => {
      console.log('Window width listener: cleanup');
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <article className="panel widget">
      <span className="number">02</span>
      <h2>Live window width</h2>
      <p className="large-number">{width}<span className="unit">px</span></p>
      <p className="muted">Resize your browser window.</p>
      <p className="hint">The resize listener is removed when this widget is hidden.</p>
    </article>
  );
}
