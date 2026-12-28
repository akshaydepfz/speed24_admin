import Image from "next/image";
import Link from "next/link";

const logoSrc = "/logo.png";

/** User-facing product name (consumer app: Speed24/7). */
export const BRAND_DISPLAY_NAME = "Speed24/7";

type LogoProps = {
  size?: number;
  className?: string;
  priority?: boolean;
};

/** Brand mark from `public/logo.png`. */
export function Speed24Logo({ size = 36, className = "", priority }: LogoProps) {
  return (
    <Image
      src={logoSrc}
      alt=""
      width={size}
      height={size}
      className={`rounded-md shrink-0 object-cover ${className}`}
      priority={priority}
    />
  );
}

type BrandLockupProps = {
  variant: "sidebar" | "on-primary" | "on-surface";
  linkHome?: boolean;
};

export function Speed24BrandLockup({ variant, linkHome }: BrandLockupProps) {
  const onPrimary = variant === "sidebar" || variant === "on-primary";
  const logoSize = variant === "on-surface" ? 36 : 40;

  const text = <BrandText onPrimary={onPrimary} />;

  const inner = (
    <div className="flex items-center gap-gutter-sm min-w-0">
      <Speed24Logo
        size={logoSize}
        priority={variant === "sidebar"}
        className={onPrimary ? "ring-1 ring-secondary/40" : "ring-1 ring-outline"}
      />
      {text}
    </div>
  );

  if (linkHome) {
    return (
      <Link
        href="/"
        className="rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        aria-label={`${BRAND_DISPLAY_NAME} Admin — Dashboard`}
      >
        {inner}
      </Link>
    );
  }

  return inner;
}

function BrandText({ onPrimary }: { onPrimary: boolean }) {
  return (
    <div className="flex flex-col min-w-0">
      <span
        className={`font-headline text-headline-md leading-none tracking-tight ${
          onPrimary ? "text-on-primary" : "text-primary"
        }`}
      >
        {BRAND_DISPLAY_NAME}
      </span>
      <span
        className={`font-label text-label-sm uppercase tracking-widest mt-1 ${
          onPrimary ? "text-sidebar-text" : "text-text-muted"
        }`}
      >
        Admin panel
      </span>
    </div>
  );
}