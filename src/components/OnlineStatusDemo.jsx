
import useOnlineStatus from '../hooks/useOnlineStatus';

function OnlineStatusDemo() {
  const isOnline = useOnlineStatus();

  return (
    <section className="demo-card">
      <h2>5. useOnlineStatus</h2>

      <p>
        Internet status: {isOnline ? 'Online' : 'Offline'}
      </p>

      <p>
        {isOnline
          ? 'Your connection is available.'
          : 'Your connection is unavailable.'}
      </p>
    </section>
  );
}

export default OnlineStatusDemo;
