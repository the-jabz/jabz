import React from "react";


export function Login() {
  return (
    <div className="flex items-center">
      <a
        href="/login"
        className="
          bg-white
          text-[#23272a]
          px-4
          py-2.5
          rounded-full
          text-sm
          font-semibold
          hover:bg-gray-200
          transition-colors
          duration-200
        "
      >
        Log In
      </a>
    </div>
  );
}
