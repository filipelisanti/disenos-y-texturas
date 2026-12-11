import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost-dark" | "link";

type CommonProps = {
  variant?: ButtonVariant;
  compact?: boolean;
  block?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type AnchorProps = CommonProps & {
  href: string;
  /** Abre en pestaña nueva (WhatsApp, Instagram). */
  external?: boolean;
  "aria-label"?: string;
};

type NativeButtonProps = CommonProps & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export function buttonClasses({
  variant = "primary",
  compact,
  block,
  className,
}: Pick<CommonProps, "variant" | "compact" | "block" | "className">) {
  if (variant === "link") return ["btn-link", className].filter(Boolean).join(" ");
  return ["btn", `btn-${variant}`, compact && "btn--compact", block && "btn--block", className]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: AnchorProps | NativeButtonProps) {
  const { variant = "primary", compact, block, icon, className, children } = props;
  const cls = buttonClasses({ variant, compact, block, className });
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {variant === "link" && (
        <span className="btn-link__arrow" aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  if (props.href !== undefined) {
    const externalProps = props.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a href={props.href} className={cls} aria-label={props["aria-label"]} {...externalProps}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={cls}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props["aria-label"]}
    >
      {content}
    </button>
  );
}
