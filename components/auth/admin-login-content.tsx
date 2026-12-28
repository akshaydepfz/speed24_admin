"use client";

import { signInAdmin, type LoginState } from "@/app/login/actions";
import {
  Activity,
  ArrowRight,
  Eye,
  EyeOff,
  HeartPulse,
  Info,
  Lock,
  Mail,
  Package,
  ShieldCheck,
  Stethoscope,
  Store,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";

const initialState: LoginState = {};

export function AdminLoginContent() {
  const searchParams = useSearchParams();
  const nextRaw = searchParams.get("next");
  const nextPath =
    nextRaw && nextRaw.startsWith("/") && !nextRaw.startsWith("//")
      ? nextRaw
      : undefined;

  const [state, formAction, pending] = useActionState(signInAdmin, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotInfo, setForgotInfo] = useState<string | null>(null);

  const feedback = forgotInfo
    ? {
        className:
          "rounded border border-primary/25 bg-primary-tint px-3.5 py-2.5 flex items-center gap-2 font-body text-body-sm text-primary",
        text: forgotInfo,
      }
    : state.error
      ? {
          className:
            "rounded border border-danger/30 bg-danger-container px-3.5 py-2.5 flex items-center gap-2 font-body text-body-sm text-on-danger-container",
          text: state.error,
        }
      : state.info
        ? {
            className:
              "rounded border border-success/30 bg-success-container px-3.5 py-2.5 flex items-center gap-2 font-body text-body-sm text-on-success-container",
            text: state.info,
          }
        : null;

  return (
    <div className="min-h-dvh grid grid-cols-1 md:grid-cols-2">
      <LoginBrandAside />

      <main className="min-h-dvh bg-surface flex flex-col justify-center items-center p-6 sm:p-10 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-md flex flex-col gap-8">
          <div className="flex md:hidden items-center gap-gutter-sm pb-4 border-b border-outline">
            <BrandMark variant="mobile" />
          </div>

          <div className="flex flex-col gap-3">
            <div className="w-11 h-11 rounded-md bg-primary-tint border border-primary/15 flex items-center justify-center text-primary">
              <Lock className="w-5 h-5" aria-hidden />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-lg text-on-surface">
                Welcome back!
              </h2>
              <p className="font-body text-body-md text-text-muted">
                Sign in to your Speed24 admin dashboard.
              </p>
            </div>
          </div>

          <form action={formAction} className="flex flex-col gap-5" noValidate>
            {nextPath ? (
              <input type="hidden" name="next" value={nextPath} />
            ) : null}

            <EmailField />
            <PasswordField
              showPassword={showPassword}
              onToggle={() => setShowPassword((v) => !v)}
            />

            <div className="flex items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  id="remember-me"
                  name="remember"
                  type="checkbox"
                  className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                />
                <span className="font-body text-body-sm text-text-muted">
                  Remember me
                </span>
              </label>
              <button
                id="btn-forgot-password"
                type="button"
                onClick={() => {
                  setForgotInfo(
                    "Contact your Speed24 Super Admin or IT security desk to reset admin credentials.",
                  );
                }}
                className="font-label text-label-md text-primary hover:text-primary-hover hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                Forgot password?
              </button>
            </div>

            {feedback ? (
              <div className={feedback.className} role="status">
                <Info className="w-4 h-4 text-primary shrink-0" aria-hidden />
                <span>{feedback.text}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={pending}
              className="w-full py-3 px-4 rounded-md bg-primary hover:bg-primary-hover disabled:opacity-60 text-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2 transition-colors duration-state-change card-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {pending ? "Signing in…" : "Sign In"}
              <ArrowRight className="w-4 h-4" aria-hidden />
            </button>

            <p className="font-label text-label-md text-text-muted text-center">
              Use your Speed24 super admin account (8+ character password).
            </p>
          </form>

          <div className="pt-4 border-t border-outline flex items-center justify-center gap-2 text-text-muted">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0" aria-hidden />
            <span className="font-body text-body-sm">
              Secure access to your healthcare management platform.
            </span>
          </div>

          <p className="block md:hidden text-center font-label text-label-md text-text-muted">
            © 2026 Speed24. All rights reserved.
          </p>
        </div>
      </main>
    </div>
  );
}

function EmailField() {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor="login-email"
        className="font-label text-label-md text-on-surface"
      >
        Email Address
      </label>
      <div className="relative">
        <Mail
          className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden
        />
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@speed24.in"
          className="w-full pl-10 pr-4 py-3 rounded-md border border-outline bg-surface-subtle text-body-md text-on-surface placeholder:text-text-muted focus:outline-none focus:bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-state-change"
        />
      </div>
    </div>
  );
}

function PasswordField({
  showPassword,
  onToggle,
}: {
  showPassword: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor="login-password"
        className="font-label text-label-md text-on-surface"
      >
        Password
      </label>
      <div className="relative">
        <Lock
          className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden
        />
        <input
          id="login-password"
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          required
          placeholder="Enter your password"
          className="w-full pl-10 pr-11 py-3 rounded-md border border-outline bg-surface-subtle text-body-md text-on-surface placeholder:text-text-muted focus:outline-none focus:bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-state-change"
        />
        <button
          type="button"
          aria-label={showPassword ? "Hide password" : "Show password"}
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded text-text-muted hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {showPassword ? (
            <EyeOff className="w-4 h-4" aria-hidden />
          ) : (
            <Eye className="w-4 h-4" aria-hidden />
          )}
        </button>
      </div>
    </div>
  );
}

function BrandMark({ variant }: { variant: "desktop" | "mobile" }) {
  const onPrimary = variant === "desktop";
  return (
    <div className="flex items-center gap-gutter-sm">
      <div
        className={`${variant === "desktop" ? "w-10 h-10" : "w-9 h-9"} rounded ${onPrimary ? "bg-secondary" : "bg-primary"} flex items-center justify-center text-accent shrink-0`}
      >
        <HeartPulse className="w-5 h-5" aria-hidden />
      </div>
      <div className="flex flex-col">
        <span
          className={`font-headline text-headline-md leading-none tracking-tight ${onPrimary ? "text-on-primary" : "text-primary"}`}
        >
          Speed24
        </span>
        <span
          className={`font-label text-label-sm uppercase tracking-widest mt-1 ${onPrimary ? "text-sidebar-text" : "text-text-muted"}`}
        >
          ADMIN PANEL
        </span>
      </div>
    </div>
  );
}

function LoginBrandAside() {
  return (
    <aside
      aria-label="Speed24 brand showcase"
      className="hidden md:flex min-h-dvh bg-primary text-on-primary p-8 lg:p-12 flex-col justify-between gap-8 border-r border-primary-hover"
    >
      <BrandMark variant="desktop" />

      <div className="flex flex-col gap-6 max-w-xl my-auto">
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-display-lg text-on-primary text-balance">
            Healthcare operations, simplified.
          </h1>
          <p className="font-body text-body-md text-sidebar-text text-pretty max-w-prose">
            One intelligent platform to manage pharmacies, doctors, customers
            and healthcare deliveries.
          </p>
        </div>

        <div className="w-full max-w-sm lg:max-w-lg rounded-lg overflow-hidden border border-secondary/70 bg-primary-hover p-gutter-lg card-shadow">
          <LoginIllustration />
        </div>
      </div>

      <div className="pt-4 border-t border-secondary/40">
        <p className="font-label text-label-md text-sidebar-text">
          © 2026 Speed24. All rights reserved.
        </p>
      </div>
    </aside>
  );
}

function LoginIllustration() {
  const tiles = [
    { icon: Store, label: "Pharmacies", value: "248" },
    { icon: Stethoscope, label: "Doctors", value: "186" },
    { icon: Package, label: "Orders today", value: "1.2k" },
    { icon: Activity, label: "Live deliveries", value: "84" },
  ];

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between">
        <span className="font-label text-label-sm text-sidebar-text uppercase tracking-wider">
          Operations snapshot
        </span>
        <span className="px-2 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">
          Live
        </span>
      </div>
      <div className="grid grid-cols-2 gap-gutter-sm">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="rounded-md bg-secondary/40 border border-secondary/60 p-3 flex flex-col gap-2"
          >
            <tile.icon className="w-4 h-4 text-accent" aria-hidden />
            <span className="font-display text-display-lg text-on-primary tabular-nums leading-none">
              {tile.value}
            </span>
            <span className="font-label text-label-md text-sidebar-text">
              {tile.label}
            </span>
          </div>
        ))}
      </div>
      <div className="h-2 rounded-full bg-secondary/50 overflow-hidden flex">
        <span className="h-full bg-accent w-[72%]" />
        <span className="h-full bg-primary-tint/40 flex-1" />
      </div>
      <p className="font-body text-body-sm text-sidebar-text">
        72% on-time medicine delivery across active service cities.
      </p>
    </div>
  );
}