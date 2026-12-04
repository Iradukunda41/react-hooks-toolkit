import { useRef } from 'react';
import MyInput from './MyInput';

function RefPropDemo() {
  const inputRef = useRef(null);

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-teal-700">
        F. Custom Input with Ref
      </h2>

      <MyInput
        ref={inputRef}
        label="Your Name"
        placeholder="Enter your name"
      />

      <button
        onClick={() => inputRef.current?.focus()}
        className="mt-4 rounded-lg bg-teal-600 px-4 py-2 text-white"
      >
        Focus Custom Input
      </button>
    </section>
  );
}

export default RefPropDemo;
