import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonVariant = "whatsapp" | "primary" | "outline-light" | "outline-dark" | "ghost-light" | "ghost-dark";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-xl text-center font-display font-bold tracking-[-0.005em] transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out select-none active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45 aria-disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  whatsapp:
    "bg-whatsapp text-abyss shadow-[0_10px_30px_-12px_rgba(37,211,102,0.6)] hover:bg-[#3ae07a] hover:shadow-[0_14px_34px_-12px_rgba(37,211,102,0.75)]",
  primary: "bg-brand text-white shadow-[0_10px_30px_-14px_rgba(0,102,204,0.7)] hover:bg-[#0a74e0]",
  "outline-light": "border border-white/28 bg-white/[0.04] text-white hover:border-white/55 hover:bg-white/[0.09]",
  "outline-dark": "border border-abyss/18 bg-white text-abyss hover:border-brand/50 hover:text-brand",
  "ghost-light": "text-white/85 hover:text-white underline-offset-4 hover:underline",
  "ghost-dark": "text-brand hover:text-abyss underline-offset-4 hover:underline",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-[0.9375rem] whitespace-nowrap",
  md: "min-h-12 px-5 text-[1rem]",
  lg: "min-h-14 px-5 text-[1rem] sm:px-6 sm:text-[1.0625rem]",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className = ""): string {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant = "primary", size = "md", className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}

type LinkButtonProps = { href: string; variant?: ButtonVariant; size?: ButtonSize; className?: string; children: ReactNode } & Omit<
  ComponentPropsWithoutRef<typeof Link>,
  "href" | "className"
>;

export function LinkButton({ href, variant = "primary", size = "md", className = "", ...props }: LinkButtonProps) {
  return <Link href={href} className={buttonClasses(variant, size, className)} {...props} />;
}
