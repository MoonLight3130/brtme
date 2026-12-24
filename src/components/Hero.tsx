import { useEffect, useState, type CSSProperties } from 'react';
import { loadHeroPoster, loadHeroVideo } from '../assets/heroMedia';

export default function Hero() {
  const [posterUrl, setPosterUrl] = useState<string>();
  const [videoUrl, setVideoUrl] = useState<string>();

  useEffect(() => {
    let cancelled = false;
    const urls: string[] = [];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    loadHeroPoster()
      .then((url) => { urls.push(url); if (!cancelled) setPosterUrl(url); })
      .catch(() => undefined);
    if (!reduced) {
      loadHeroVideo()
        .then((url) => { urls.push(url); if (!cancelled) setVideoUrl(url); })
        .catch(() => undefined);
    }
    return () => { cancelled = true; urls.forEach((url) => URL.revokeObjectURL(url)); };
  }, []);

  return (
        <div className="hero" id="top">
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
                <p className="eyebrow rv"><span className="sq"></span>BR Technology — Middle East</p>
                <h1 data-split>Intelligent infrastructure for <span className="grad-text">connected businesses.</span></h1>
                <p className="hero-sub rv" style={{ '--d': '.3s' } as CSSProperties}>We integrate <strong>digital infrastructure, data center facilities and building technology</strong> — consultancy, design, engineering, implementation and lifecycle management, end to end.</p>
                <div className="hero-ctas rv" style={{ '--d': '.42s' } as CSSProperties}>
                  <a className="btn btn-solid" href="#contact"><span className="btn-label">Start a project</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg></a>
                  <a className="btn btn-outline" href="#services"><span className="btn-label">Explore services</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg></a>
                </div>
                <div className="hero-tags rv" style={{ '--d': '.54s' } as CSSProperties} aria-label="Focus areas">
                  <span>AI-Ready Data Centers</span><span>Smart Buildings</span><span>Cybersecurity</span><span>Critical Infrastructure</span>
                </div>
            </div>
          </div>
        </div>
  );
}
