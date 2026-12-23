import { useCallback, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { CityScene } from "./components/CityScene";
import { Logo } from "./components/Logo";
import { NotifyForm } from "./components/NotifyForm";
import { STATUS_LABEL, type Phase } from "./types";

export default function App() {
  const [phase, setPhase] = useState<Phase>("standby");
  const [pulse, setPulse] = useState(0);
  const [tower, setTower] = useState("");
  const [hot, setHot] = useState(false);
  const yawLabel = useRef<HTMLSpanElement>(null);
  const onHover = useCallback((name: string) => setTower(name), []);

  function ignite() {
    setPulse((n) => n + 1);
    setHot(true);
    window.setTimeout(() => setHot(false), 1400);
  }

  return (
    <>
      <div className="shell" data-phase={phase}>
        <CityScene phase={phase} pulse={pulse} onHover={onHover} yawLabel={yawLabel} />
        <div className="veil" aria-hidden="true" />

        <header className="bar">
          <div className="brand">
            <span className="sig-node sm" aria-hidden="true" />
            <span>BR Technology</span>
          </div>
          <p className="domain">brtme.com</p>
          <div className="status" aria-live="polite">
            <span className={`live-dot ${phase}`} />
            <span>{STATUS_LABEL[phase]}</span>
          </div>
        </header>

        <main className="panel">
          <Logo />
          <p className="kicker">Launching</p>
          <h1 className="headline">
            <span>Coming</span>
            <span className="signal">
              <span className="grad">soon</span>
              <span className="sig-node" aria-hidden="true" />
            </span>
          </h1>
          <p className="lede">Where structure meets signal.</p>
          <NotifyForm onPhase={setPhase} />

          <div className="hud">
            <p className="hud-read">
              <span>{tower || "Drag the city"}</span>
              <span className="yaw">
                YAW <span ref={yawLabel}>0.62</span>
              </span>
            </p>
            <div className="hud-actions">
              <button type="button" className={`ignite ${hot ? "hot" : ""}`} onClick={ignite}>
                Ignite
              </button>
              <p>Drag to orbit. Click a tower. Arrows turn it.</p>
            </div>
          </div>
        </main>
      </div>
      <Analytics />
    </>
  );
}
