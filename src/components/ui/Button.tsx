import type React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "ghost";
};

export default function Button({
  variant = "default",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const base = "inline-flex items-center gap-2 rounded px-3 py-1 text-sm";
  const variants: Record<string, string> = {
    default: "bg-blue-500 text-white hover:bg-blue-600",
    ghost: "bg-transparent text-gray-800 hover:bg-gray-100",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
