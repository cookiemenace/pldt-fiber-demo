import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

/** One primary / one secondary button style — single CTA per screen is the design rule. */
export default function Button({
  variant = "primary",
  children,
  className = "",
  disabled,
  ...rest
}: Props) {
  const base =
    "w-full rounded-2xl px-5 py-4 text-base font-semibold transition active:scale-[0.99] flex items-center justify-center gap-2.5 select-none";
  const styles =
    variant === "primary"
      ? `bg-pldt-navy text-white shadow-lg shadow-pldt-navy/25 ${
          disabled ? "opacity-40" : "hover:bg-pldt-navy-deep"
        }`
      : `bg-white text-pldt-navy border-2 border-pldt-navy/25 ${
          disabled ? "opacity-40" : "hover:border-pldt-navy"
        }`;
  return (
    <button disabled={disabled} className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </button>
  );
}
