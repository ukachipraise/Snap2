import React from "react";

export default function Dropdown({ items, open }) {
  return (
    <div
      className={`absolute top-10 left-0 bg-white shadow-lg rounded-lg p-4 w-40 transition-all duration-300 ease-in-out ${
        open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
      }`}
    >
      <ul className="flex flex-col gap-3 text-gray-600">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-3 cursor-pointer hover:text-black">
            {item.icon && <img src={item.icon} alt={item.label} className="w-4 h-4" />}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
