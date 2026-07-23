import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary" | "text";
type ButtonSurface = "light" | "dark";

type SharedButtonProps = {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  surface?: ButtonSurface;
  variant?: ButtonVariant;
};

type LinkButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href"> & {
    disabled?: boolean;
    href: string;
  };

type NativeButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: never;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const baseClassName =
  "group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-[var(--radius-control)] border px-5 py-3 text-sm font-semibold leading-none tracking-[-0.01em] transition-[color,background-color,border-color,transform] duration-[var(--duration-micro)] ease-[var(--ease-standard)] focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-45";

const variantClassNames: Record<
  ButtonSurface,
  Record<ButtonVariant, string>
> = {
  light: {
    primary:
      "border-ink bg-ink text-warm-white hover:border-burgundy hover:bg-burgundy",
    secondary:
      "border-line bg-transparent text-ink hover:border-ink hover:bg-stone/30",
    text:
      "min-h-0 rounded-none border-x-0 border-t-0 border-b-line px-0 py-1 text-ink hover:border-copper hover:text-copper",
  },
  dark: {
    primary:
      "border-warm-white bg-warm-white text-ink hover:border-copper hover:bg-copper hover:text-warm-white",
    secondary:
      "border-white/35 bg-transparent text-warm-white hover:border-warm-white hover:bg-white/8",
    text:
      "min-h-0 rounded-none border-x-0 border-t-0 border-b-white/35 px-0 py-1 text-warm-white hover:border-copper hover:text-copper",
  },
};

function getClassName({
  className = "",
  surface = "light",
  variant = "primary",
}: Pick<SharedButtonProps, "className" | "surface" | "variant">) {
  return `${baseClassName} ${variantClassNames[surface][variant]} ${className}`;
}

function ButtonContent({
  children,
  icon,
  iconPosition = "end",
}: Pick<SharedButtonProps, "children" | "icon" | "iconPosition">) {
  return (
    <>
      {icon && iconPosition === "start" ? (
        <span aria-hidden="true">{icon}</span>
      ) : null}
      <span>{children}</span>
      {icon && iconPosition === "end" ? (
        <span
          aria-hidden="true"
          className="transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5"
        >
          {icon}
        </span>
      ) : null}
    </>
  );
}

export function Button(props: ButtonProps) {
  if ("href" in props && props.href) {
    const {
      children,
      className,
      disabled,
      href,
      icon,
      iconPosition,
      surface,
      variant,
      ...linkProps
    } = props;
    const resolvedClassName = getClassName({ className, surface, variant });

    if (disabled) {
      return (
        <span
          aria-disabled="true"
          className={`${resolvedClassName} cursor-not-allowed opacity-45`}
        >
          <ButtonContent icon={icon} iconPosition={iconPosition}>
            {children}
          </ButtonContent>
        </span>
      );
    }

    return (
      <Link className={resolvedClassName} href={href} {...linkProps}>
        <ButtonContent icon={icon} iconPosition={iconPosition}>
          {children}
        </ButtonContent>
      </Link>
    );
  }

  const nativeProps = props as NativeButtonProps;
  const {
    children,
    className,
    icon,
    iconPosition,
    surface,
    type = "button",
    variant,
    ...buttonProps
  } = nativeProps;

  return (
    <button
      className={getClassName({ className, surface, variant })}
      type={type}
      {...buttonProps}
    >
      <ButtonContent icon={icon} iconPosition={iconPosition}>
        {children}
      </ButtonContent>
    </button>
  );
}
