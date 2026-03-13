import React from "react";

const Button = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  iconRight: IconRight,
  iconLeft: IconLeft,
  ...props
}) => {
  const variants = {
    primary:
      "bg-brand-primary text-white hover:bg-brand-primary-light shadow-lg shadow-brand-primary/10",
    secondary: "bg-white/5 text-brand-muted hover:text-white hover:bg-white/10",
    ghost: "text-brand-primary hover:text-brand-primary-light",
  };

  const baseStyles =
    "font-bold rounded-fame-md transition-all flex items-center justify-center gap-2 active:scale-95";
  const sizeStyles =
    variant === "ghost"
      ? "px-0 py-0 text-xs uppercase tracking-widest"
      : "px-8 py-4";

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {IconLeft && <IconLeft size={18} />}
      {children}
      {IconRight && <IconRight size={18} />}
    </button>
  );
};

export default Button;
