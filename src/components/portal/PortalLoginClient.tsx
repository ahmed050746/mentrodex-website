"use client";

import Link from "next/link";
import { SiteBrand } from "@/components/SiteBrand";
import { useRouter } from "next/navigation";
import { useRef, useState, useSyncExternalStore } from "react";
import { PortalLoginFallback } from "./PortalLoginFallback";
import styles from "./portal.module.css";

type LoginResponse = {
  ok?: boolean;
  error?: string;
  redirectTo?: string;
};

function safeRedirectPath(path: unknown): string | null {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) {
    return null;
  }
  return path;
}

function redirectStatusMessage(dest: string): string {
  if (dest.startsWith("/portal/lesson/")) {
    return "Redirecting to your lesson…";
  }
  return "Redirecting…";
}

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function PortalLoginClient() {
  const router = useRouter();
  const mounted = useIsClient();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [statusLine, setStatusLine] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const inFlightRef = useRef(false);

  async function attemptLogin() {
    if (inFlightRef.current) return;

    const id = identifier.trim();
    const pw = password;
    if (!id || !pw) {
      setError("Enter your email or phone and password.");
      setStatusLine(null);
      return;
    }

    inFlightRef.current = true;
    setError(null);
    setStatusLine("Signing in…");
    setLoading(true);

    let navigating = false;
    try {
      const res = await fetch("/api/portal/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ identifier: id, password: pw }),
      });

      let json: LoginResponse;
      try {
        json = (await res.json()) as LoginResponse;
      } catch {
        setError("We couldn't complete sign-in. Please try again.");
        setStatusLine(null);
        return;
      }

      if (!res.ok) {
        const msg =
          json.error ??
          "Invalid credentials or inactive account. Check your details and try again.";
        setError(msg);
        setStatusLine(null);
        return;
      }

      if (json.ok !== true) {
        setError(
          json.error ?? "We couldn't complete sign-in. Please try again.",
        );
        setStatusLine(null);
        return;
      }

      const dest = safeRedirectPath(json.redirectTo);
      if (!dest) {
        setError("Sign-in worked, but we couldn't open your course. Please try again.");
        setStatusLine(null);
        return;
      }

      setStatusLine(redirectStatusMessage(dest));
      navigating = true;
      if (typeof window !== "undefined" && dest === window.location.pathname) {
        router.refresh();
      } else {
        router.replace(dest);
        router.refresh();
      }
      return;
    } catch {
      setError("Network error. Check your connection and try again.");
      setStatusLine(null);
    } finally {
      inFlightRef.current = false;
      if (!navigating) {
        setLoading(false);
      }
    }
  }

  if (!mounted) {
    return <PortalLoginFallback />;
  }

  function onEnterKey(e: React.KeyboardEvent) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    void attemptLogin();
  }

  return (
    <div className={styles.portalPage}>
      <Link className={styles.backLink} href="/" aria-label="Back to home">
        ← Back
      </Link>
      <div className={styles.brandMark} aria-label="Mentrodex">
        <SiteBrand height={40} />
      </div>
      <p className={styles.brandSub}>Student portal</p>
      <div className={styles.card}>
        <h1 id="portal-signin-heading">Sign in</h1>
        <p className={styles.muted}>Use the email or phone number on your enrollment.</p>
        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
        <div role="form" aria-labelledby="portal-signin-heading" onKeyDown={onEnterKey}>
          <div className={styles.field}>
            <label htmlFor="portal-id">Email or phone number</label>
            <input
              id="portal-id"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="portal-pw">Password</label>
            <input
              id="portal-pw"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>
          <button
            type="button"
            className={styles.btnPrimary}
            disabled={loading}
            onClick={() => void attemptLogin()}
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
          {statusLine ? (
            <p className={styles.statusLine} role="status" aria-live="polite">
              {statusLine}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}