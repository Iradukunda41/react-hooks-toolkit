
import { useRef, useState, useCallback } from 'react';
import useClickOutside from '../hooks/useClickOutside';

function ClickOutsideDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useClickOutside(menuRef, closeMenu);

  return (
    <section className="demo-card">
      <h2>7. useClickOutside</h2>

      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Close Menu' : 'Open Menu'}
      </button>

      {isOpen && (
        <div ref={menuRef} className="menu-box">
          <p>This is the menu.</p>
          <p>Click outside this box to close it.</p>
        </div>
      )}
    </section>
  );
}

export default ClickOutsideDemo;
