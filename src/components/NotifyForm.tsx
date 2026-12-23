import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Phase } from "../types";

const STORAGE_KEY = "brtme-notify";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readSavedEmail(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function writeSavedEmail(value: string) {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, value);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* private browsing */
  }
}

interface NotifyFormProps {
  onPhase: (phase: Phase) => void;
  onSuccessPulse?: () => void;
}

export function NotifyForm({ onPhase, onSuccessPulse }: NotifyFormProps) {
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    const existing = readSavedEmail();
    if (existing) {
      doneRef.current = true;
      setSaved(existing);
      onPhase("reserved");
    }
  }, [onPhase]);

  function handleFocus() {
    if (!doneRef.current) onPhase("listening");
  }

  function handleBlur() {
    window.setTimeout(() => {
      if (!doneRef.current) onPhase("standby");
    }, 180);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Please enter a valid email address.");
      setShake(true);
      window.setTimeout(() => setShake(false), 460);
      return;
    }

    setError("");
    setBusy(true);
    window.setTimeout(() => {
      writeSavedEmail(trimmed);
      doneRef.current = true;
      setSaved(trimmed);
      setBusy(false);
      onPhase("reserved");
      onSuccessPulse?.();
    }, 640);
  }

  function handleReset() {
    writeSavedEmail("");
    doneRef.current = false;
    setSaved("");
    setEmail("");
    setError("");
    onPhase("standby");
  }

  if (saved) {
    return (
      <div className="notify-block" id="notify">
        <div className="notify-confirmed" role="status">
          <span className="confirmed-dot" aria-hidden="true" />
          <div className="confirmed-copy">
            <p className="confirmed-title">Signal locked — you’re on the list.</p>
            <p className="confirmed-mail">{saved}</p>
            <p className="confirmed-sub">
              We’ll notify you the moment BR Technology goes live.
              <button type="button" className="reset-link" onClick={handleReset}>
                Change email
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form className="notify-block" id="notify" onSubmit={handleSubmit} noValidate>
      <p className="notify-label">STAY CONNECTED</p>
      <label className="sr-only" htmlFor="email-input">
        Email address
      </label>
      <div className={`notify-field ${error ? "is-invalid" : ""} ${shake ? "is-shaking" : ""}`}>
        <span className="field-indicator" aria-hidden="true" />
        <input
          id="email-input"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Enter your email for launch access"
          maxLength={120}
          value={email}
          aria-invalid={error ? true : undefined}
          aria-describedby="email-hint"
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        <button className="notify-cta" type="submit" disabled={busy}>
          {busy ? (
            <>
              <span className="cta-spinner" aria-hidden="true" />
              <span>Connecting</span>
            </>
          ) : (
            <>
              <span>Stay Connected</span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </>
          )}
        </button>
      </div>
      <p id="email-hint" className={`notify-hint ${error ? "is-error" : ""}`} role={error ? "alert" : undefined}>
        {error || "Receive a single launch dispatch. No spam, ever."}
      </p>
    </form>
  );
}
