
import useKeyPress from '../hooks/useKeyPress';

function KeyPressDemo() {
  const isEnterPressed = useKeyPress('Enter');

  return (
    <section className="demo-card">
      <h2>6. useKeyPress</h2>

      <p>
        Press the Enter key on your keyboard.
      </p>

      <p>
        Status: {isEnterPressed ? 'Enter is pressed!' : 'Waiting...'}
      </p>
    </section>
  );
}

export default KeyPressDemo;
