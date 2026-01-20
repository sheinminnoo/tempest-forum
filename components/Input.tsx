type InputProps = {
  placeholder?: string;
  label?: string;
  type?: string;
};

function Input({ placeholder, label, type = "text" }: InputProps) {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-sm text-white/80">{label}</label>}

      <input
        type={type}
        placeholder={placeholder}
        className="
          w-full
          rounded-md
          bg-surface
          px-4
          py-2.5
          text-sm
          text-white
          placeholder-white/40
          outline-none
          ring-1 ring-white/10
          focus:ring-2 focus:ring-accent
          transition
        "
      />
    </div>
  );
}

export default Input;
