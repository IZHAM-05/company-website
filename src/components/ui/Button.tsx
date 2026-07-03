import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold transition-all duration-300";

  const variants = {
    primary:
      "bg-blue-600 text-white shadow-lg hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl",

    secondary:
      "border border-gray-300 bg-white text-gray-900 hover:-translate-y-1 hover:border-blue-600 hover:text-blue-600",
  };

  return (
    <Link
      href={href}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}