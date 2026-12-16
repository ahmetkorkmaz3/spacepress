/** @jsxImportSource react */
import { type ReactNode } from "react";
import { APP_NAME, FEEDBACK_URL } from "../../shared/app-info";
import { LogoMark } from "../components/Logo";

/** Centered card layout shared by the login and onboarding screens. */
export function AuthLayout({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className="auth-page">
      <div className={`auth-card${wide ? " wide" : ""}`}>
        <div className="auth-brand">
          <LogoMark size={36} />
          <span className="auth-brand-name">{APP_NAME}</span>
        </div>
        {children}
      </div>
      <div className="auth-footer">
        <a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer">
          Feedback & bug reports
        </a>
      </div>
    </div>
  );
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="auth-error" role="alert">
      {message}
    </div>
  );
}

export function LoginScreen() {
  const redirect = encodeURIComponent(window.location.href);
  return (
    <AuthLayout>
      <h1 className="auth-title">Sign in to {APP_NAME}</h1>
      <p className="muted">Use your WordPress administrator account to open your books.</p>
      <a className="btn primary" href={`/wp-login.php?redirect_to=${redirect}`}>Sign in with WordPress</a>
    </AuthLayout>
  );
}
