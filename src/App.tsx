import { useCallback, useEffect, useRef, useState } from "react";
import { CityScene } from "./components/CityScene";
import { Logo } from "./components/Logo";
import { NotifyForm } from "./components/NotifyForm";
import { STATUS_LABEL, type Phase, type TowerInfo } from "./types";

export default function App() {
  const [phase, setPhase] = useState<Phase>("standby");
  const [pulse, setPulse] = useState(0);
  const [tower, setTower] = useState<TowerInfo | null>(null);
  const [pulsing, setPulsing] = useState(false);

  const yawLabel = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const handleHover = useCallback((info: TowerInfo | null) => {
    setTower(info);
  }, []);

  const triggerPulse = useCallback(() => {
    setPulse((n) => n + 1);
    setPulsing(true);
    window.setTimeout(() => setPulsing(false), 1200);
  }, []);

  // Subtle ambient cursor glow on fine-pointer devices
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let raf = 0;
    let tx = -200;
    let ty = -200;
    let cx = -200;
    let cy = -200;

    function onMove(e: MouseEvent) {
      tx = e.clientX;
      ty = e.clientY;
    }

    function loop() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="app-shell" id="top" data-phase={phase}>
      <CityScene phase={phase} pulse={pulse} onHover={handleHover} yawLabel={yawLabel} />

      <div className="atmosphere-veil" aria-hidden="true" />
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />

      <header className="top-nav">
        <div className="nav-left">
          <Logo variant="nav" />
        </div>

        <div className="nav-center" aria-hidden="true">
          <span className="nav-divider" />
          <span className="nav-tag">BRTME.COM</span>
          <span className="nav-divider" />
        </div>

        <div className="nav-right" aria-live="polite">
          <span className={`status-pill is-${phase}`}>
            <span className="status-dot" aria-hidden="true" />
            <span>{STATUS_LABEL[phase]}</span>
          </span>
        </div>
      </header>

      <main className="hero-stage">
        <section className="hero-content" aria-labelledby="hero-title">
          <p className="hero-kicker">
            <span className="kicker-dot" aria-hidden="true" />
            COMING SOON / A NEW ERA OF TECHNOLOGY
          </p>

          <h1 id="hero-title" className="hero-headline">
            Building the <span className="headline-accent">Future.</span>
          </h1>

          <p className="hero-subhead">Where Structure Meets Signal.</p>

          <p className="hero-description">
            We&apos;re creating something extraordinary. A new digital experience is on its way.
          </p>

          <NotifyForm onPhase={setPhase} onSuccessPulse={triggerPulse} />
        </section>

        <aside className="city-hud" aria-label="Interactive city telemetry">
          <div className="hud-telemetry">
            <div className="hud-row">
              <span className="hud-key">{tower ? tower.sector : "SECTOR · LIVE"}</span>
              <span className="hud-yaw">
                ORBIT <span ref={yawLabel}>33°</span>
              </span>
            </div>
            <p className="hud-target">
              {tower ? `${tower.name} · ${tower.heightLabel}` : "Drag to orbit · Click any tower"}
            </p>
          </div>

          <button
            type="button"
            className={`pulse-btn ${pulsing ? "is-pulsing" : ""}`}
            onClick={triggerPulse}
          >
            <span className="pulse-ring-icon" aria-hidden="true" />
            <span>Emit Signal</span>
          </button>
        </aside>
      </main>
    </div>
  );
}
