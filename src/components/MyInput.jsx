function MyInput({ ref, label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block font-medium text-slate-700">
        {label}
      </span>

      <input
        ref={ref}
        {...props}
        className="w-full rounded-lg border border-slate-300 p-3 focus:border-teal-600 focus:outline-none"
      />
    </label>
  );
}

export default MyInput;
