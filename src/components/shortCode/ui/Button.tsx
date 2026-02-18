import Link from "next/link";

const variants = {
  primary:
    "inline-flex items-center justify-center py-3 px-5 bg-primary rounded-full text-white font-normal transition duration-400 hover:bg-black",
  secondary:
    "inline-flex items-center justify-center px-8 py-3.5 bg-white text-title rounded-full font-bold transition duration-300 hover:bg-black hover:text-white",
} as const;

export type ButtonVariant = keyof typeof variants;

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

const Button = ({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
  disabled = false,
}: ButtonProps) => {
  const baseClasses = variants[variant];
  const combinedClassName = `${baseClasses} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
    >
      {children}
    </button>
  );
};

export default Button;
