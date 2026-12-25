import { useEffect, useState, type CSSProperties } from 'react';
import { loadHeroPoster, loadHeroVideo } from '../assets/heroMedia';

export default function Hero() {
  const [posterUrl, setPosterUrl] = useState<string>();
  const [videoUrl, setVideoUrl] = useState<string>();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger smooth entrance on the very next paint frame
    const raf = requestAnimationFrame(() => {
      setVisible(true);
    });

    let cancelled = false;
    const urls: string[] = [];

    loadHeroPoster()
      .then((url) => {
        urls.push(url);
        if (!cancelled) setPosterUrl(url);
      })
      .catch(() => undefined);

    loadHeroVideo()
      .then((url) => {
        urls.push(url);
        if (!cancelled) setVideoUrl(url);
      })
      .catch(() => undefined);

    return () => {
      cancelAnimationFrame(raf);
      cancelled = true;
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const reveal = (delayMs: number): CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0px)' : 'translateY(22px)',
    transition: `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
  });

  return (
    <div className="hero" id="top">
      <style>{`
        .hero-video,
        .hero-poster {
          filter: none !important;
          opacity: 1 !important;
          mix-blend-mode: normal !important;
        }

        .hero-overlay {
          background: linear-gradient(
            90deg,
            rgba(2, 10, 32, 0.85) 0%,
            rgba(2, 10, 32, 0.45) 42%,
            transparent 70%
          ) !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
        }

        /* Ensure inline transition is never blocked by reduced-motion wildcard */
        .hero-copy .hero-item {
          transition-property: opacity, transform !important;
          transition-duration: 0.65s !important;
          transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1) !important;
        }

        @media (max-width: 640px) {
          .hero-overlay {
            background: linear-gradient(
              180deg,
              rgba(2, 10, 32, 0.45) 0%,
              rgba(2, 10, 32, 0.35) 35%,
              rgba(2, 10, 32, 0.88) 72%,
              rgba(2, 10, 32, 0.96) 100%
            ) !important;
          }
        }
      `}</style>

      {posterUrl && (
        <img className="hero-poster" src={posterUrl} alt="" aria-hidden="true" />
      )}

      {videoUrl && (
        <video
          className="hero-video"
          id="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={posterUrl}
          src={videoUrl}
          aria-hidden="true"
          tabIndex={-1}
        />
      )}

      <div className="hero-overlay" aria-hidden="true"></div>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-item" style={reveal(40)}>
            <span className="sq"></span>BR Technology — Middle East
          </p>
          <h1 className="hero-item" style={reveal(120)}>
            Intelligent infrastructure for{' '}
            <span className="grad-text">connected businesses.</span>
          </h1>
          <p className="hero-sub hero-item" style={reveal(200)}>
            We integrate{' '}
            <strong>
              digital infrastructure, data center facilities and building technology
            </strong>{' '}
            — consultancy, design, engineering, implementation and lifecycle
            management, end to end.
          </p>
          <div className="hero-ctas hero-item" style={reveal(280)}>
            <a className="btn btn-solid" href="#contact">
              <span className="btn-label">Start a project</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h15M13 5l7 7-7 7" />
              </svg>
            </a>
            <a className="btn btn-outline" href="#services">
              <span className="btn-label">Explore services</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h15M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div
            className="hero-tags hero-item"
            style={reveal(360)}
            aria-label="Focus areas"
          >
            <span>AI-Ready Data Centers</span>
            <span>Smart Buildings</span>
            <span>Cybersecurity</span>
            <span>Critical Infrastructure</span>
          </div>
        </div>
      </div>
    </div>
  );
}