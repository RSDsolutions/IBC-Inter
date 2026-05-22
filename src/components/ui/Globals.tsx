import React from 'react';

export const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "white" | "amber";
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-sora font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-corp-blue text-white hover:bg-corp-blue-hover hover:-translate-y-0.5 cta-shadow hover:shadow-[0_8px_20px_rgba(29,78,216,0.45)]",
    outline:
      "border border-navy-border text-white hover:bg-white/5 hover:border-slate-500 hover:-translate-y-0.5",
    white:
      "bg-white text-navy-deep hover:bg-slate-50 hover:-translate-y-0.5 shadow-sm hover:shadow-md",
    amber:
      "bg-amber-alert text-navy-deep hover:bg-amber-400 hover:-translate-y-0.5 shadow-sm hover:shadow-md font-bold",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Badge = ({
  children,
  variant = "sky",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "sky" | "amber" | "outline-white" | "green";
  className?: string;
}) => {
  const variants = {
    sky: "bg-sky-accent/15 text-sky-accent border border-sky-accent/20 font-semibold",
    amber: "bg-amber-alert/15 text-amber-alert border border-amber-alert/20 font-semibold",
    "outline-white": "border border-white/30 text-white/80 font-medium",
    green: "bg-success-green/15 text-success-green border border-success-green/20 font-semibold",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] uppercase tracking-wider ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
