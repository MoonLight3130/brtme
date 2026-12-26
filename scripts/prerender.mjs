import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SSR_DIST = path.join(ROOT, 'dist-ssr');

const ROUTES = [
  '/',
  '/services/network-and-wireless/',
  '/services/data-centre-design-and-build/',
  '/services/digital-infrastructure-ict/',
  '/services/cybersecurity/',
  '/services/structured-cabling/',
  '/services/physical-security/',
  '/services/av-iptv-control-rooms/',
  '/services/smart-building-hospitality/',
  '/sectors/',
  '/about/',
  '/contact/',
  '/insights/',
  '/insights/ai-ready-data-centres-uae-power-cooling/',
  '/insights/tia-942-structured-cabling-high-density-facilities/',
  '/insights/converged-ip-backbones-1000-key-hotels/',
  '/insights/iso-11064-control-room-design-ergonomics/',
  '/insights/ot-physical-security-convergence-middle-east/',
  '/insights/enterprise-wifi-sd-access-high-density-campuses/',
  '/insights/turnkey-ict-reduces-fit-out-delays/',
  '/insights/uae-cybersecurity-compliance-iso-27001-readiness/',
  '/insights/edge-and-containerised-data-centres-middle-east/',
  '/insights/bms-iot-energy-management-commercial-buildings/',
];

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const serverEntryUrl = pathToFileURL(path.join(SSR_DIST, 'entry-server.js')).href;
const { render } = await import(serverEntryUrl);

for (const route of ROUTES) {
  const { html, headTags } = render(route);

  // Strip default static title/meta tags replaced by per-route SeoHead tags
  let page = template
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/i, '')
    .replace(/<meta\s+property="og:(?:type|title|description|image|image:width|image:height)"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:(?:card|image)"[^>]*>/gi, '')
    .replace('</head>', `${headTags}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  const outFile =
    route === '/'
      ? path.join(DIST, 'index.html')
      : path.join(DIST, route.replace(/^\/|\/$/g, ''), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, page, 'utf8');
  console.log(`Prerendered ${route} -> ${path.relative(ROOT, outFile)}`);
}

fs.rmSync(SSR_DIST, { recursive: true, force: true });
