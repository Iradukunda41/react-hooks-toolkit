
import { useState } from 'react';

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const savedValue = localStorage.getItem(key);

      return savedValue !== null
        ? JSON.parse(savedValue)
        : initialValue;
    } catch (error) {
      console.error('Error reading localStorage:', error);
      return initialValue;
    }
  });

  const updateValue = (newValue) => {
    setValue((currentValue) => {
      const valueToStore =
        typeof newValue === 'function'
          ? newValue(currentValue)
          : newValue;

      try {
        localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error('Error saving to localStorage:', error);
      }

      return valueToStore;
    });
  };

  return [value, updateValue];
}

export default useLocalStorage;
