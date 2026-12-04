
import useWindowSize from '../hooks/useWindowSize';

function WindowSizeDemo() {
  const { width, height } = useWindowSize();

  return (
    <section className="demo-card">
      <h2>4. useWindowSize</h2>

      <p>Window width: {width}px</p>
      <p>Window height: {height}px</p>

      <p>Resize your browser to see the changes.</p>
    </section>
  );
}

export default WindowSizeDemo;
