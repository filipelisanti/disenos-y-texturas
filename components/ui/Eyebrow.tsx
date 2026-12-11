type Props = { children: React.ReactNode; tone?: "light" | "dark"; className?: string };

export function Eyebrow({ children, tone = "light", className = "" }: Props) {
  return <p className={`t-eyebrow ${tone === "dark" ? "t-eyebrow--dark" : ""} ${className}`}>{children}</p>;
}
