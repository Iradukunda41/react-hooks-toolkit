
import ToggleDemo from './components/ToggleDemo';
import DebounceDemo from './components/DebounceDemo';
import LocalStorageDemo from './components/LocalStorageDemo';
import WindowSizeDemo from './components/WindowSizeDemo';
import OnlineStatusDemo from './components/OnlineStatusDemo';
import KeyPressDemo from './components/KeyPressDemo';
import ClickOutsideDemo from './components/ClickOutsideDemo';
import useDocumentTitle from './hooks/useDocumentTitle';

function App() {
  useDocumentTitle('Hooks Toolkit');

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-800">
      <div className="mx-auto max-w-6xl">

        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-teal-700 md:text-4xl">
            React Hooks Toolkit
          </h1>

          <p className="mt-3 text-slate-600">
            Learn and practice eight custom React Hooks.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <ToggleDemo />
          <DebounceDemo />
          <LocalStorageDemo />
          <WindowSizeDemo />
          <OnlineStatusDemo />
          <KeyPressDemo />
          <ClickOutsideDemo />
        </div>

      </div>
    </main>
  );
}

export default App;
