type PartnerLogo = {
  name: string;
  file: string;
  /** Tall/stacked lockups get a larger height so they read at the same size as wide wordmarks. */
  tall?: boolean;
};

/*
 * Ecosystem logo marquee, modelled on the reference animation: three
 * full-width rows scrolling in alternating directions, logos separated by
 * thin teal rules, pausing on hover.
 *
 * Logo files live in public/logos/ecosystem/. They are the companies' own
 * logo artwork collected from official sites / Wikimedia Commons; confirm
 * client approval for each mark before final public launch.
 */
const logoRows: PartnerLogo[][] = [
  [
    { name: 'CommScope', file: 'commscope.svg' },
    { name: 'Panduit', file: 'panduit.svg' },
    { name: 'Corning', file: 'corning.svg' },
    { name: 'R&M', file: 'r-and-m.svg', tall: true },
    { name: 'Leviton', file: 'leviton.svg', tall: true },
    { name: 'Siemon', file: 'siemon.svg', tall: true },
    { name: 'Excel', file: 'excel.svg', tall: true },
    { name: 'Cisco', file: 'cisco.svg', tall: true },
    { name: 'Palo Alto Networks', file: 'palo-alto-networks.svg' },
    { name: 'Fortinet', file: 'fortinet.svg' },
  ],
  [
    { name: 'Axis', file: 'axis.svg', tall: true },
    { name: 'Pelco', file: 'pelco.svg' },
    { name: 'Hikvision', file: 'hikvision.svg' },
    { name: 'Milestone', file: 'milestone.svg' },
    { name: 'Dahua', file: 'dahua.svg', tall: true },
    { name: 'Lenel', file: 'lenel.svg', tall: true },
    { name: 'HID', file: 'hid.svg', tall: true },
    { name: 'Barco', file: 'barco.svg', tall: true },
    { name: 'Christie', file: 'christie.svg' },
    { name: 'Samsung', file: 'samsung.svg' },
    { name: 'Shure', file: 'shure.svg' },
  ],
  [
    { name: 'Crestron', file: 'crestron.svg' },
    { name: 'Bose', file: 'bose.svg' },
    { name: 'Jabra', file: 'jabra.svg', tall: true },
    { name: 'Schneider Electric', file: 'schneider-electric.svg', tall: true },
    { name: 'Sunbird', file: 'sunbird.svg', tall: true },
    { name: 'LiquidStack', file: 'liquidstack.svg' },
    { name: 'ABB', file: 'abb.svg', tall: true },
    { name: 'Interel', file: 'interel.svg' },
    { name: 'VingCard Elsafe', file: 'vingcard-elsafe.svg', tall: true },
    { name: 'ASSA ABLOY', file: 'assa-abloy.svg' },
  ],
];

function LogoRow({ logos, reverse }: { logos: PartnerLogo[]; reverse?: boolean }) {
  // The list is rendered twice so the -50% loop point is seamless.
  const doubled = [...logos, ...logos];
  return (
    <div className="logo-marquee-row">
      <div className={`logo-marquee-track${reverse ? ' reverse' : ''}`}>
        {doubled.map((logo, index) => (
          <span className="logo-marquee-item" key={`${logo.name}-${index}`} aria-hidden={index >= logos.length}>
            <img
              className={logo.tall ? 'logo-img tall' : 'logo-img'}
              src={`/logos/ecosystem/${logo.file}`}
              alt={index >= logos.length ? '' : logo.name}
              draggable={false}
            />
            <span className="logo-marquee-sep" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <section className="partners" id="partners">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow rv"><span className="sq"></span>Technology Ecosystem</p>
            <h2 data-split>Best of breed platforms, <span className="grad-text">integrated by us.</span></h2>
          </div>
          <p className="lede rv">Solutions are built from a broad technology ecosystem and aligned to each client&apos;s approved vendor list, never a single vendor lock in.</p>
        </div>
      </div>

      <div className="logo-marquee rv" aria-label="Technology ecosystem partners">
        {logoRows.map((row, index) => (
          <LogoRow key={index} logos={row} reverse={index % 2 === 1} />
        ))}
      </div>

      <div className="wrap">
        <p className="partners-note rv">Names shown reflect the technology ecosystem in the BR Technology profile. Final platform selection is confirmed against project requirements and each client&apos;s approved vendor list.</p>
      </div>
    </section>
  );
}
