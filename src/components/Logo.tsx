import mark from "../assets/logo-mark.svg?raw";

export function Logo() {
  return (
    <div className="lockup reveal d2">
      <div className="halo" aria-hidden="true" />
      <div
        className="mark"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: mark }}
      />
      <p className="wordmark">
        <span>BR</span> Technology
      </p>
    </div>
  );
}
