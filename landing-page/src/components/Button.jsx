import React from "react";

export default function Button({
  label,
  variant = "default",
  onClick,
  fullWidth = false,
}) {
  const base =
    "px-4 py-2 rounded-xl font-medium transition-all duration-200 ease-in-out";

  const styles = {
    default: `${base} bg-black text-white hover:bg-gray-800`,
    outline: `${base} border border-gray-400 text-gray-700 hover:border-black hover:text-black`,
    ghost: `${base} text-gray-700 hover:text-black`,
  };

  return (
    <button
      className={`${styles[variant]} ${fullWidth ? "w-full" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
