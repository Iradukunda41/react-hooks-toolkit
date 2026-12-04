import { useRef } from 'react';

function ConfirmDialog() {
  const dialogRef = useRef(null);

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-teal-700">
        D. Native Dialog
      </h2>

      <button
        onClick={() => dialogRef.current?.showModal()}
        className="rounded-lg bg-teal-600 px-4 py-2 text-white"
      >
        Open Dialog
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="dialog-title"
        className="m-auto w-11/12 max-w-md rounded-xl p-6 shadow-xl backdrop:bg-black/50"
      >
        <h3 id="dialog-title" className="mb-3 text-lg font-bold">
          Confirmation
        </h3>

        <p className="mb-5 text-slate-600">
          This dialog is controlled using useRef.
        </p>

        <button
          onClick={() => dialogRef.current?.close()}
          className="rounded-lg bg-slate-700 px-4 py-2 text-white"
        >
          Close Dialog
        </button>
      </dialog>
    </section>
  );
}

export default ConfirmDialog;
