import React from "react";

const Badge = ({children, variant = "primary", icon: Icon, className = ""}) => {
  const variants = {
    primary: "bg-brand-primary/10 border-brand-primary/20 text-brand-primary",
    secondary: "bg-orange-500/10 border-orange-500/20 text-orange-500",
    muted: "bg-slate-500/10 border-slate-500/20 text-brand-muted",
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 border rounded-full text-[10px] font-bold uppercase tracking-widest ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={12} />}
      {children}
    </div>
  );
};

export default Badge;
