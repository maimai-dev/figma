import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// COLORS
export const theme = {
  primary: "#002C5F",
  accent: "#FDCB2E",
  background: "#F5F7FA",
  surface: "#FFFFFF",
};

// COMPONENTS
export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-5", className)}
      {...props}
    >
      {children}
    </div>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
}

export function Button({ className, variant = "primary", size = "md", children, ...props }: ButtonProps) {
  const variants = {
    primary: "bg-[#FDCB2E] text-[#002C5F] hover:bg-[#eebb20]",
    secondary: "bg-[#002C5F] text-white hover:bg-[#001f43]",
    outline: "border-2 border-[#002C5F] text-[#002C5F] hover:bg-slate-50",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base font-semibold",
    lg: "px-8 py-4 text-lg font-bold",
    icon: "p-3",
  };

  return (
    <button
      className={cn(
        "rounded-full transition-colors flex items-center justify-center gap-2 disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Badge({ 
  status, 
  children 
}: { 
  status: "approved" | "pending" | "rejected", 
  children: React.ReactNode 
}) {
  const styles = {
    approved: "bg-green-100 text-green-700",
    pending: "bg-orange-100 text-orange-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <span className={cn("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider", styles[status])}>
      {children}
    </span>
  );
}

export function Input({ className, icon: Icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon?: any }) {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <Icon size={20} />
        </div>
      )}
      <input
        className={cn(
          "w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 transition-all focus:outline-none focus:ring-2 focus:ring-[#002C5F]/20 focus:border-[#002C5F]",
          Icon ? "pl-12 pr-4" : "px-4",
          className
        )}
        {...props}
      />
    </div>
  );
}
