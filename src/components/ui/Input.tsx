interface InputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function Input({
  type = "text",
  placeholder,
  value,
  onChange,
}: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="
        w-full
        h-11
        px-4
        rounded-xl
        border
        border-[#e6e6e6]
        text-[#171717]
        text-sm
        outline-none
        focus:border-[#171717]
        transition
      "
    />
  );
}

export default Input;