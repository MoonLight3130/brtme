import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Phase } from "../types";

const KEY = "brtme-notify";

function readSaved() {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function writeSaved(value: string) {
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    /* private mode */
  }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NotifyForm({ onPhase }: { onPhase: (phase: Phase) => void }) {
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    const existing = readSaved();
    if (existing) {
      doneRef.current = true;
      setSaved(existing);
      onPhase("reserved");
    }
  }, [onPhase]);

  function focus() {
    if (!doneRef.current) onPhase("listening");
  }

  function blur() {
    window.setTimeout(() => {
      if (!doneRef.current) onPhase("standby");
    }, 180);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const next = email.trim();
    if (!EMAIL.test(next)) {
      setError("Enter a valid email address.");
      setShake(true);
      window.setTimeout(() => setShake(false), 460);
      return;
    }
    setError("");
    setBusy(true);
    window.setTimeout(() => {
      writeSaved(next);
      doneRef.current = true;
      setSaved(next);
      setBusy(false);
      onPhase("reserved");
    }, 680);
  }

  function reset() {
    writeSaved("");
    doneRef.current = false;
    setSaved("");
    setEmail("");
    setError("");
    onPhase("standby");
  }

  if (saved) {
    return (
      <div className="form-slot reveal d6" id="notify">
        <div className="ok" role="status">
          <span className="sig-node ok-node" aria-hidden="true" />
          <div>
            <p className="ok-title">You're on the list</p>
            <p className="ok-mail">{saved}</p>
            <p className="ok-sub">
              One note, when we open.
              <button type="button" className="text-btn" onClick={reset}>
                Use a different email
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form className="form-slot reveal d6" id="notify" onSubmit={submit} noValidate>
      <label className="sr" htmlFor="email">
        Email address
      </label>
      <div className={`mail ${error ? "invalid" : ""} ${shake ? "shake" : ""}`}>
        <span className="field-node" aria-hidden="true" />
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Email address"
          maxLength={120}
          value={email}
          aria-invalid={error ? true : undefined}
          aria-describedby="email-hint"
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          onFocus={focus}
          onBlur={blur}
        />
        <button className="notify-btn" type="submit" disabled={busy}>
          {busy ? (
            <>
              <span className="spinner" aria-hidden="true" />
              <span>Saving</span>
            </>
          ) : (
            <>
              <span>Notify me</span>
              <svg viewBox="0 0 14 14" aria-hidden="true">
                <path
                  d="M2 7h10M8 3l4 4-4 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </>
          )}
        </button>
      </div>
      <p id="email-hint" className={`hint ${error ? "is-error" : ""}`} role={error ? "alert" : undefined}>
        {error || "One email when we launch. Nothing else."}
      </p>
    </form>
  );
}
