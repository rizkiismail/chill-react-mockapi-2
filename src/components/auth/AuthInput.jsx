import React from "react";

export default function AuthInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
}) {
  return (
    <div>
      <label className="block text-white mb-2">{label}</label>

      <input
        className="w-full h-12 rounded-full bg-transparent border border-white/20 px-5 text-white outline-none"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
