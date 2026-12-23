export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="grid" />
      <div className="vignette" />
      <svg className="field" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="rgba(26,212,200,0.38)" strokeWidth="1">
          <path className="dash" d="M0 160 H90 V250 H210 V190 H320" />
          <path className="dash slow" d="M40 420 H160 V500 H80" />
          <path className="dash" d="M0 640 H130 V700 H250" />
          <path className="dash slow" d="M1440 140 H1320 V230 H1180 V180 H1080" />
          <path className="dash" d="M1440 480 H1300 V560 H1380" />
          <path className="dash slow" d="M1440 720 H1260 V640 H1160" />
          <path className="dash" d="M520 0 V70 H600 V40" />
          <path className="dash slow" d="M900 900 V820 H980 V860" />
        </g>
        <g fill="#1ad4c8">
          <circle cx="210" cy="190" r="2.2" />
          <circle cx="320" cy="190" r="1.6" opacity="0.7" />
          <circle cx="160" cy="500" r="2" />
          <circle cx="250" cy="700" r="1.8" />
          <circle cx="1180" cy="180" r="2.2" />
          <circle cx="1080" cy="180" r="1.5" opacity="0.7" />
          <circle cx="1300" cy="560" r="2" />
          <circle cx="1160" cy="640" r="1.7" />
          <circle cx="600" cy="40" r="1.8" />
          <circle cx="980" cy="860" r="1.8" />
        </g>
      </svg>
      <svg className="arc" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="arcStroke" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#0c8f8c" stopOpacity="0" />
            <stop offset="35%" stopColor="#1ad4c8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#d8fffc" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path
          className="arc-path"
          d="M-90 780 C 180 840, 420 620, 700 430 S 1180 90, 1560 10"
          fill="none"
          stroke="url(#arcStroke)"
          strokeWidth="1.6"
        />
        <path
          className="arc-path thin"
          d="M-40 820 C 240 860, 500 680, 760 490 S 1220 160, 1520 70"
          fill="none"
          stroke="rgba(26,212,200,0.28)"
          strokeWidth="0.8"
        />
      </svg>
      <div className="spotlight" />
      <div className="grain" />
    </div>
  );
}
