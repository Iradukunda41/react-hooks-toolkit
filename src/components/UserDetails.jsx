import { useEffect, useState } from 'react';

export default function UserDetails() {
  const [userId, setUserId] = useState('1');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      setLoading(true);
      setError('');
      setUser(null);
      console.log(`User request ${userId}: started`);

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Could not load this user. Please try again.');
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setUser(data);
          console.log(`User request ${userId}: completed`);
        }
      } catch (err) {
        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          setError(err.message || 'Something went wrong.');
        } else {
          console.log(`User request ${userId}: cancelled`);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      console.log(`User request ${userId}: cleanup`);
      controller.abort();
    };
  }, [userId]);

  return (
    <section className="panel user-panel">
      <div className="user-heading">
        <div>
          <span className="number">03</span>
          <h2>User details</h2>
          <p className="muted">Select users quickly to test request cancellation.</p>
        </div>

        <label className="select-label">
          Choose user
          <select value={userId} onChange={(event) => setUserId(event.target.value)}>
            {Array.from({ length: 10 }, (_, index) => (
              <option key={index + 1} value={String(index + 1)}>
                User {index + 1}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading && <p className="status">Loading user...</p>}
      {error && <p className="error" role="alert">Error: {error}</p>}

      {!loading && !error && user && (
        <div className="user-result">
          <div className="avatar">{user.name.charAt(0)}</div>
          <div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.company?.name}</p>
            <p>{user.address?.city}</p>
          </div>
        </div>
      )}
      <p className="hint">Uses AbortController with the userId dependency.</p>
    </section>
  );
}
