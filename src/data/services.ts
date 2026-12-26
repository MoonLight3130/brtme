import type { FaqItem } from './seo';

export interface CapabilityGroup {
  title: string;
  detail: string;
  items: string[];
}

export interface ServiceData {
  slug: string;
  num: string;
  name: string;
  formValue: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  shortDesc: string;
  outcome: string;
  h1Lead: string;
  h1Accent: string;
  heroSummary: string;
  challengeHeading: string;
  challengeParagraphs: string[];
  solutionHeading: string;
  solutionParagraphs: string[];
  capabilities: CapabilityGroup[];
  standards: string[];
  sectors: Array<{ name: string; relevance: string }>;
  partners: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export const SERVICES_DATA: ServiceData[] = [
  {
    slug: 'network-and-wireless',
    num: '01',
    name: 'Network & Wireless',
    formValue: 'Network & Wireless',
    path: '/services/network-and-wireless/',
    seoTitle: 'Network Infrastructure Company UAE | BR Technology',
    seoDescription:
      'Enterprise LAN, Wi-Fi, SD-WAN, SD-Access and IoT networking in the UAE. Engineered for resilient connectivity, automation and AIOps across campuses.',
    primaryKeyword: 'network infrastructure company UAE',
    shortDesc:
      'Intent-based enterprise networking with automation, analytics and assurance built in, on-premises and in the cloud.',
    outcome: 'resilient connectivity people never have to think about.',
    h1Lead: 'Network infrastructure & enterprise wireless',
    h1Accent: 'across the UAE.',
    heroSummary:
      'Intent-based LAN, Wi-Fi, SD-WAN and industrial IoT networking engineered with automation, telemetry and assurance for high-density facilities across the Middle East.',
    challengeHeading: 'Why fragmented networks slow down modern facilities',
    challengeParagraphs: [
      'Commercial campuses, hotels, hospitals and critical facilities across the UAE rely on hundreds of concurrent services running over the same IP foundation—from cloud applications and unified communications to building management, CCTV and guest room automation.',
      'When switching, wireless, WAN and IoT segments are procured from separate contractors without a unified architecture, operations teams face coverage dead zones, manual VLAN provisioning, inconsistent security policies and slow fault isolation.',
    ],
    solutionHeading: 'Converged, automated networking built for continuous availability',
    solutionParagraphs: [
      'BR Technology designs, deploys and supports intent-based enterprise networks that unify campus LAN, high-density Wi-Fi, SD-Access and SD-WAN under central policy and AIOps visibility.',
      'We engineer every layer—from core and distribution switching to RF heat-mapped wireless and resilient WAN edge—so your network scales cleanly across multi-building estates and regional branches.',
    ],
    capabilities: [
      {
        title: 'Enterprise LAN, Wi-Fi & SD-Access',
        detail: 'Policy-driven campus switching and high-density wireless engineered for seamless roaming and zero-trust segmentation.',
        items: [
          'Core, distribution and PoE++ access switching architectures',
          'Predictive RF modelling, heat-mapping and post-deployment site surveys',
          'Automated fabric segmentation with Software-Defined Access (SD-Access)',
        ],
      },
      {
        title: 'SD-WAN & Cloud Connectivity',
        detail: 'Resilient multi-link WAN fabrics connecting UAE offices, branches and cloud workloads.',
        items: [
          'Application-aware traffic steering across MPLS, fibre and 5G/LTE',
          'Centralised orchestration, zero-touch branch provisioning and QoS',
          'Direct cloud on-ramps and encrypted site-to-site overlays',
        ],
      },
      {
        title: 'IoT, Industrial Networking & Collaboration',
        detail: 'Deterministic connectivity for OT/BMS devices alongside enterprise voice and video.',
        items: [
          'Segregated VLANs and micro-segmentation for BMS, IPTV, CCTV and IoT sensors',
          'Ruggedised industrial switching for utilities, aviation and plant rooms',
          'Enterprise calling, meeting room collaboration and contact centre readiness',
        ],
      },
    ],
    standards: ['IEEE 802.11ax / 802.11be', 'Zero-Trust Network Segmentation', 'ITIL Lifecycle Operations'],
    sectors: [
      { name: 'Enterprise', relevance: 'Multi-floor offices and smart campuses with high-density wireless and unified collaboration.' },
      { name: 'Hospitality & Healthcare', relevance: '1,000+ key resorts and clinical facilities requiring uninterrupted roaming and guest/clinical separation.' },
      { name: 'Banking & Finance', relevance: 'Low-latency, redundant branch and headquarters networks with strict traffic isolation.' },
      { name: 'Government', relevance: 'Resilient wide-area and campus connectivity supporting critical public-sector operations.' },
    ],
    partners: ['Cisco', 'Fortinet', 'Palo Alto Networks', 'CommScope'],
    faqs: [
      {
        question: 'Do you perform wireless RF surveys before and after installation in Dubai and the UAE?',
        answer:
          'Yes. We conduct predictive RF design using floor plans prior to cabling and follow up with active on-site validation surveys after installation to verify coverage, capacity and roaming performance.',
      },
      {
        question: 'Can you integrate BMS, CCTV and IPTV onto a single converged IP network?',
        answer:
          'Yes. We design segmented, QoS-enforced converged IP backbones so building automation, physical security, IPTV and corporate users share resilient hardware without compromising security or bandwidth.',
      },
      {
        question: 'Do you support multi-site SD-WAN deployments across the Middle East?',
        answer:
          'Yes. Our engineering team designs and deploys SD-WAN fabrics connecting headquarters, remote branches and cloud environments with centralised policy and automated failover.',
      },
      {
        question: 'What ongoing support do you provide after handover?',
        answer:
          'We offer structured lifecycle management, firmware and configuration governance, monitoring and SLA-backed operational support tailored to your internal IT team.',
      },
    ],
    relatedSlugs: ['structured-cabling', 'cybersecurity', 'digital-infrastructure-ict'],
  },
  {
    slug: 'data-centre-design-and-build',
    num: '02',
    name: 'Data Centre Design & Build',
    formValue: 'Data Center Design & Build',
    path: '/services/data-centre-design-and-build/',
    seoTitle: 'Data Centre Design and Build UAE | BR Technology',
    seoDescription:
      'Turnkey AI-ready data centre design and build in the UAE. Power, precision cooling, white space, DCIM, micro and containerised data centres.',
    primaryKeyword: 'data centre design and build UAE',
    shortDesc:
      'Facility engineering for AI-ready data centres: power, cooling, white space and operations, from micro to hyperscale-ready halls.',
    outcome: 'commissioned capacity that stays available, efficiently.',
    h1Lead: 'Data centre design & build',
    h1Accent: 'in the UAE & Middle East.',
    heroSummary:
      'Turnkey facility engineering for AI-ready, enterprise, edge and containerised data centres—combining resilient power, precision cooling, white space fit-out, DCIM and 24/7 operations.',
    challengeHeading: 'Engineering for high-density AI loads and regional climate',
    challengeParagraphs: [
      'Data centres in the UAE operate under demanding ambient temperatures while rack power densities continue to climb for AI, cloud and high-performance compute workloads.',
      'Coordinating electrical, mechanical, fire suppression, containment, structured cabling and DCIM across disconnected subcontractors introduces handover friction, schedule delays and single points of failure.',
    ],
    solutionHeading: 'Single-team accountability from white space design to 24/7 operations',
    solutionParagraphs: [
      'BR Technology delivers end-to-end data centre design and build—engineering electrical redundancy, precision cooling, aisle containment, fire detection and suppression, raised floors, racks and DCIM/EMS as one integrated system.',
      'Whether you are commissioning an enterprise server room, an edge or containerised facility, or a hyperscale-ready data hall, we stay accountable from initial consultancy through Integrated Systems Testing (IST) and ongoing operations.',
    ],
    capabilities: [
      {
        title: 'Critical Power & Electrical Resilience',
        detail: 'Redundant power distribution engineered for continuous availability and clean maintainability.',
        items: [
          'Uninterruptible Power Supplies (UPS), PDUs and intelligent rack power',
          'Busbar trunking, LV/MV switchgear and standby generator integration',
          'Redundant A+B power pathways and automated transfer switching',
        ],
      },
      {
        title: 'Precision & High-Density Cooling',
        detail: 'Thermal architectures tailored to Middle East ambient conditions and rising rack densities.',
        items: [
          'Chillers, CRAC / CRAH units and in-row precision cooling',
          'Hot and cold aisle containment to maximise cooling efficiency',
          'High-density and liquid cooling readiness for AI compute clusters',
        ],
      },
      {
        title: 'White Space, Fire Protection & DCIM',
        detail: 'Complete physical fit-out, environmental monitoring and modular deployment options.',
        items: [
          'Clean-agent fire suppression, VESDA early smoke detection and raised access floors',
          'Server cabinets, cages, physical access control and CCTV integration',
          'DCIM / EMS telemetry, edge, containerised and micro data centres, plus 24/7 DC operations',
        ],
      },
    ],
    standards: ['TIA-942', 'Uptime Tier-Aligned Topologies', 'ISO 27001 Physical Controls'],
    sectors: [
      { name: 'Data Centres & Hyperscalers', relevance: 'AI-ready white space, containment, liquid cooling readiness and high-density power distribution.' },
      { name: 'Banking & Finance', relevance: 'Resilient core and disaster-recovery data rooms where uptime is non-negotiable.' },
      { name: 'Government', relevance: 'Sovereign, physically secured compute facilities supporting national and municipal digital services.' },
      { name: 'Enterprise', relevance: 'On-premises server rooms, edge pods and containerised data centres for campuses and industrial sites.' },
    ],
    partners: ['Schneider Electric', 'ABB', 'LiquidStack', 'Sunbird', 'CommScope', 'Panduit'],
    faqs: [
      {
        question: 'Can you deliver both small edge/containerised data centres and full enterprise data halls?',
        answer:
          'Yes. We engineer and build everything from modular micro and containerised data centres for rapid edge deployment to multi-rack enterprise and hyperscale-ready white space.',
      },
      {
        question: 'How do you handle high-density AI rack cooling in the UAE climate?',
        answer:
          'We combine precision chillers and CRAC/CRAH systems with hot/cold aisle containment and liquid-cooling-ready architectures to maintain thermal stability and energy efficiency under high rack loads.',
      },
      {
        question: 'Do you include DCIM and environmental monitoring in your turnkey scope?',
        answer:
          'Yes. We integrate DCIM and EMS platforms to monitor power usage, thermal conditions, leak detection and rack capacity in real time.',
      },
      {
        question: 'Do you provide ongoing maintenance after data centre commissioning?',
        answer:
          'Yes. Our lifecycle services cover preventive maintenance, 24/7 monitoring and data centre operations support.',
      },
    ],
    relatedSlugs: ['structured-cabling', 'physical-security', 'cybersecurity'],
  },
  {
    slug: 'digital-infrastructure-ict',
    num: '03',
    name: 'Digital Infrastructure & ICT',
    formValue: 'Digital Infrastructure & ICT',
    path: '/services/digital-infrastructure-ict/',
    seoTitle: 'Digital Infrastructure & ICT Solutions UAE | BR Technology',
    seoDescription:
      'Turnkey digital infrastructure and ICT integration in the UAE. Converged cloud connectivity, compute, storage, networks and lifecycle management.',
    primaryKeyword: 'digital infrastructure & ICT solutions UAE',
    shortDesc:
      'The converged foundation everything else runs on: cloud, compute, networks and building systems engineered as one platform.',
    outcome: 'one architecture, one programme team, no gaps between packages.',
    h1Lead: 'Digital infrastructure & ICT',
    h1Accent: 'engineered as one platform.',
    heroSummary:
      'Turnkey ICT and ELV systems integration across the UAE and Middle East—unifying cloud connectivity, compute, storage, enterprise networks and building technology under one accountable programme team.',
    challengeHeading: 'Closing the gap between IT and building technology packages',
    challengeParagraphs: [
      'On major developments and enterprise fit-outs, passive cabling, active networking, compute, security and building automation are often split across multiple contractors.',
      'That fragmentation creates interface disputes, delayed commissioning and duplicated infrastructure that drives up capital and operational costs.',
    ],
    solutionHeading: 'One accountable partner from consultancy to lifecycle operations',
    solutionParagraphs: [
      'BR Technology acts as your single ICT and ELV systems integrator—owning architecture, engineering coordination, vendor alignment, installation, testing and handover.',
      'Whether you require a full turnkey ICT package or a targeted infrastructure upgrade, every layer is designed to work together cleanly from day one.',
    ],
    capabilities: [
      {
        title: 'Cloud Connectivity, Compute & Storage',
        detail: 'Hybrid-ready infrastructure supporting enterprise workloads and regional data residency.',
        items: [
          'Hyperconverged, server and enterprise storage architectures',
          'Hybrid cloud interconnectivity, backup and business continuity',
          'Virtualisation and workload migration readiness',
        ],
      },
      {
        title: 'Converged ICT & ELV Integration',
        detail: 'Unified IP backbones linking corporate IT with building and operational systems.',
        items: [
          'Master ICT/ELV design coordination and interface management',
          'Convergence of enterprise networks, physical security, AV and BMS',
          'Approved Vendor List (AVL) alignment and multi-vendor integration',
        ],
      },
      {
        title: 'Programme Delivery & Managed Operations',
        detail: 'Structured governance from design workshops through post-handover support.',
        items: [
          'Consultancy, technical submittals and shop drawings',
          'Dedicated project management, testing and commissioning',
          'Lifecycle support, SLA maintenance and managed operations',
        ],
      },
    ],
    standards: ['TIA/EIA & ISO Standards Alignment', 'ISO 27001-Aligned Governance', 'Turnkey Programme Delivery'],
    sectors: [
      { name: 'Enterprise', relevance: 'Headquarters, regional offices and multi-building campuses requiring one accountable ICT partner.' },
      { name: 'Banking & Finance', relevance: 'Resilient core infrastructure and operations centres built for strict uptime and auditability.' },
      { name: 'Hospitality & Healthcare', relevance: 'Turnkey ICT packages covering 1,000+ key resorts and specialist healthcare facilities.' },
      { name: 'Government', relevance: 'Critical infrastructure programmes demanding coordinated security, networking and operations.' },
    ],
    partners: ['Cisco', 'Schneider Electric', 'CommScope', 'Fortinet', 'Palo Alto Networks'],
    faqs: [
      {
        question: 'Can BR Technology deliver turnkey ICT packages or work alongside our main MEP contractor?',
        answer:
          'Both. We regularly deliver full turnkey ICT and ELV packages directly for clients, as well as coordinated packages alongside main contractors and project management consultants.',
      },
      {
        question: 'Do you work within a client or consultant Approved Vendor List (AVL)?',
        answer:
          'Yes. Our broad partner ecosystem allows us to engineer solutions around your approved vendor list without compromising interoperability.',
      },
      {
        question: 'What stages of a project do you cover?',
        answer:
          'We cover all six stages: consultancy and assessment, architecture and engineering, procurement and staging, installation and integration, testing and commissioning, and ongoing lifecycle operations.',
      },
      {
        question: 'Which regions do you serve?',
        answer:
          'We support businesses across the United Arab Emirates and the wider Middle East.',
      },
    ],
    relatedSlugs: ['network-and-wireless', 'data-centre-design-and-build', 'structured-cabling'],
  },
  {
    slug: 'cybersecurity',
    num: '04',
    name: 'Cybersecurity',
    formValue: 'Cybersecurity',
    path: '/services/cybersecurity/',
    seoTitle: 'Cybersecurity Solutions UAE & Dubai | BR Technology',
    seoDescription:
      'Enterprise cybersecurity solutions in the UAE: NGFW, SOC, SIEM, IAM/PAM, cloud and OT security, penetration testing and ISO 27001 alignment.',
    primaryKeyword: 'cybersecurity solutions UAE',
    shortDesc:
      'A full security practice across people, data, applications, network and endpoints, from strategy and GRC to SOC operations.',
    outcome: 'layered protection aligned to ISO 27001 and regional frameworks.',
    h1Lead: 'Enterprise cybersecurity solutions',
    h1Accent: 'for the UAE & Middle East.',
    heroSummary:
      'Defence-in-depth across networks, endpoints, cloud, identity and Operational Technology (OT)—helping organisations in the UAE align with ISO 27001 and regional regulatory frameworks.',
    challengeHeading: 'Securing converged IT, cloud and building OT environments',
    challengeParagraphs: [
      'As enterprises in the UAE connect cloud workloads, remote workforces, smart-building controllers and industrial OT systems onto shared IP networks, the attack surface expands well beyond traditional office endpoints.',
      'Point security tools deployed without central visibility leave blind spots between perimeter firewalls, identity systems, cloud applications and physical/OT infrastructure.',
    ],
    solutionHeading: 'Layered security integrated with your underlying infrastructure',
    solutionParagraphs: [
      'BR Technology delivers a full cybersecurity practice—from perimeter NGFW/IPS, identity and data protection to SIEM/SOC monitoring, OT security, vulnerability assessments and incident response.',
      'Because we also engineer the underlying network, data centre and building systems, we embed security into the architecture rather than bolting it on afterwards.',
    ],
    capabilities: [
      {
        title: 'Network, Perimeter & Threat Prevention',
        detail: 'High-throughput inspection and segmentation across campus, data centre and branch edges.',
        items: [
          'Next-Generation Firewalls (NGFW), IPS and advanced threat prevention',
          'Zero-trust network segmentation for IT, guest and OT/BMS zones',
          'Secure remote access and encrypted WAN edge controls',
        ],
      },
      {
        title: 'SOC, SIEM, Identity & Data Protection',
        detail: 'Continuous visibility, privileged access governance and sensitive data controls.',
        items: [
          'SIEM correlation, SOC monitoring and actionable threat intelligence',
          'Identity & Access Management (IAM), PAM and Multi-Factor Authentication (MFA)',
          'Data Loss Prevention (DLP) and endpoint protection',
        ],
      },
      {
        title: 'Cloud, Application, OT Security & Assessments',
        detail: 'Proactive testing and specialised protection for critical environments.',
        items: [
          'Cloud and application security controls',
          'Operational Technology (OT) and smart-building network protection',
          'Vulnerability assessments, penetration testing, incident response and forensics',
        ],
      },
    ],
    standards: ['ISO 27001 Alignment', 'Regional UAE Framework Readiness', 'Zero-Trust Architecture'],
    sectors: [
      { name: 'Government', relevance: 'Critical infrastructure protection and security operations hubs built for high-assurance environments.' },
      { name: 'Banking & Finance', relevance: 'Multi-layered perimeter, identity, DLP and SOC readiness for regulated financial institutions.' },
      { name: 'Enterprise', relevance: 'Protecting hybrid workforces, cloud applications and corporate data across offices.' },
      { name: 'Data Centres & Hyperscalers', relevance: 'East-west traffic visibility, physical-cyber alignment and resilient core protection.' },
    ],
    partners: ['Palo Alto Networks', 'Fortinet', 'Cisco'],
    faqs: [
      {
        question: 'Can you help align our infrastructure with ISO 27001 and UAE cybersecurity expectations?',
        answer:
          'Yes. We design technical controls, segmentation, logging and governance processes aligned to ISO 27001 and regional regulatory frameworks.',
      },
      {
        question: 'Do you cover Operational Technology (OT) and smart-building networks?',
        answer:
          'Yes. We isolate and monitor BMS, CCTV, access control and industrial OT networks so building systems cannot become a lateral entry path into corporate IT.',
      },
      {
        question: 'Do you provide penetration testing and security assessments?',
        answer:
          'Yes. Our practice includes security assessments, penetration testing, incident response readiness and forensic support.',
      },
      {
        question: 'Can cybersecurity be delivered alongside a network or data centre project?',
        answer:
          'Yes—integrating security into network and data centre architecture from the outset avoids costly retrofits and ensures clean policy enforcement.',
      },
    ],
    relatedSlugs: ['network-and-wireless', 'physical-security', 'data-centre-design-and-build'],
  },
  {
    slug: 'structured-cabling',
    num: '05',
    name: 'Structured Cabling',
    formValue: 'Structured Cabling',
    path: '/services/structured-cabling/',
    seoTitle: 'Structured Cabling Company Dubai & UAE | BR Technology',
    seoDescription:
      'Standards-led structured cabling in Dubai & UAE. Cat6A copper, OS2/OM4/OM5 fibre optic backbones, FTTH/FTTO and TIA-942 data centre cabling.',
    primaryKeyword: 'structured cabling company Dubai',
    shortDesc:
      'Standards-led passive infrastructure for offices, campuses, hotels and data centres: the layer every other system depends on.',
    outcome: 'documented, testable pathways that scale for decades.',
    h1Lead: 'Structured cabling & fibre optic',
    h1Accent: 'infrastructure in Dubai & UAE.',
    heroSummary:
      'Standards-led copper and fibre optic passive infrastructure engineered to TIA/EIA-568, 569, 606, 607 and TIA-942 for offices, hotels, campuses and data centres.',
    challengeHeading: 'Why passive cabling determines long-term network reliability',
    challengeParagraphs: [
      'Passive cabling is the longest-lived asset in any building or data centre—often remaining in service through multiple generations of switches, wireless access points and servers.',
      'Poor containment routing, unlabelled patch panels, undocumented splices or non-compliant terminations cause intermittent packet loss, PoE++ thermal issues and expensive downtime during upgrades.',
    ],
    solutionHeading: 'Precision passive infrastructure built and certified to international standards',
    solutionParagraphs: [
      'BR Technology designs, installs, terminates and tests structured copper and fibre optic systems across commercial towers, hospitality resorts, campuses and high-density data centres.',
      'Every pathway, MDF/IDF room and patch panel is dressed, labelled and documented so your operations team inherits a clean, verifiable physical layer.',
    ],
    capabilities: [
      {
        title: 'Office, Campus, Hotel & Residential Cabling',
        detail: 'High-performance horizontal and riser cabling supporting data, voice, Wi-Fi and ELV endpoints.',
        items: [
          'Cat6 / Cat6A / Cat7+ shielded and unshielded copper installations',
          'MDF / IDF telecom room fit-out, racks, cable management and dressing',
          'Digital ceiling architectures for PoE lighting, sensors and access points',
        ],
      },
      {
        title: 'Fibre Optic Backbone, FTTH / FTTO & OSP',
        detail: 'High-capacity optical pathways linking floors, buildings and campus perimeters.',
        items: [
          'Single-mode (OS2) and multi-mode (OM3 / OM4 / OM5) fibre optic backbones',
          'Fibre-to-the-Home (FTTH), Fibre-to-the-Office (FTTO) and Outside Plant (OSP)',
          'Precision fusion splicing, ODF termination and optical testing',
        ],
      },
      {
        title: 'Data Centre Cabling & Standards Compliance',
        detail: 'High-density trunking and full test documentation.',
        items: [
          'Pre-terminated MTP/MPO high-density data centre fibre trunks',
          'Design and execution to TIA/EIA-568, 569, 606, 607 and TIA-942',
          'Comprehensive certification, labelling and as-built documentation',
        ],
      },
    ],
    standards: ['TIA/EIA-568', 'TIA/EIA-569', 'TIA/EIA-606 & 607', 'TIA-942'],
    sectors: [
      { name: 'Data Centres & Hyperscalers', relevance: 'High-density overhead/underfloor fibre and copper pathways engineered to TIA-942.' },
      { name: 'Hospitality & Healthcare', relevance: 'Clean, standards-led cabling across 1,000+ key hotels, guest rooms and clinical wings.' },
      { name: 'Enterprise', relevance: 'Future-ready office fit-outs, digital ceilings and campus fibre backbones.' },
      { name: 'Government', relevance: 'Segregated, labelled and documented physical layers for critical facilities.' },
    ],
    partners: ['CommScope', 'Panduit', 'Corning', 'R&M', 'Leviton', 'Siemon', 'Excel'],
    faqs: [
      {
        question: 'Which structured cabling standards do you design and build to?',
        answer:
          'We design and execute cabling systems in accordance with TIA/EIA-568, TIA/EIA-569 (pathways and spaces), TIA/EIA-606 (administration/labelling), TIA/EIA-607 (grounding/bonding) and TIA-942 for data centres.',
      },
      {
        question: 'Do you provide full test reports and as-built documentation upon handover?',
        answer:
          'Yes. Every copper and fibre link is tested, labelled consistently and delivered with complete test results and as-built rack/pathway drawings.',
      },
      {
        question: 'Can you supply and install manufacturer-warranted cabling systems?',
        answer:
          'Yes. We work with leading passive infrastructure manufacturers including CommScope, Panduit, Corning, R&M, Leviton, Siemon and Excel.',
      },
      {
        question: 'Do you handle both indoor office fit-outs and campus OSP fibre?',
        answer:
          'Yes. Our scope spans indoor horizontal/riser cabling, digital ceilings, data centre trunks, FTTH/FTTO and Outside Plant (OSP) campus fibre.',
      },
    ],
    relatedSlugs: ['data-centre-design-and-build', 'network-and-wireless', 'smart-building-hospitality'],
  },
  {
    slug: 'physical-security',
    num: '06',
    name: 'Physical Security',
    formValue: 'Physical Security',
    path: '/services/physical-security/',
    seoTitle: 'CCTV & Access Control Systems Dubai | BR Technology',
    seoDescription:
      'Enterprise physical security in Dubai & UAE: IP CCTV, thermal & PTZ cameras, video analytics, access control, Face ID, ANPR and security control rooms.',
    primaryKeyword: 'CCTV and access control Dubai',
    shortDesc:
      'Video surveillance, analytics and identity-based access, unified into centralised security operations.',
    outcome: 'one operational picture across every site and entry point.',
    h1Lead: 'CCTV, access control &',
    h1Accent: 'physical security in Dubai.',
    heroSummary:
      'Enterprise IP video surveillance, intelligent analytics, identity-based access control, ANPR and security operations centres unified into one reliable operational picture.',
    challengeHeading: 'Moving beyond isolated cameras and standalone door controllers',
    challengeParagraphs: [
      'Large campuses, resorts, commercial towers and critical facilities often accumulate separate CCTV recorders, standalone badge readers and manual gate logs that do not communicate with each other.',
      'Without unified Video Management Systems (VMS), access control integration and network segmentation, security teams spend valuable time piecing together incidents manually.',
    ],
    solutionHeading: 'Unified physical security engineered on a hardened IP backbone',
    solutionParagraphs: [
      'BR Technology integrates high-resolution surveillance, built-in video analytics, access control, visitor management and vehicle ANPR into centralised security command environments.',
      'Every camera, controller and storage node is engineered with proper network isolation, retention sizing and failover.',
    ],
    capabilities: [
      {
        title: 'IP CCTV, Thermal & Video Analytics',
        detail: 'Complete visual coverage from perimeter and outdoor campuses to interior lobbies and server halls.',
        items: [
          'Panoramic, thermal, low-light and PTZ IP camera deployments',
          'Centralised VMS, redundant NVR/SAN storage and retention planning',
          'Built-in video analytics for perimeter, crowd and exception detection',
        ],
      },
      {
        title: 'Access Control, Visitor Management & Biometrics',
        detail: 'Frictionless, auditable entry across doors, turnstiles, lifts and secure zones.',
        items: [
          'Enterprise card, mobile credential and Face ID access control',
          'Automated visitor management and turnstile/lift destination integration',
          'Audit trails and role-based zone permissions',
        ],
      },
      {
        title: 'ANPR, Vehicle Access & Security Control Rooms',
        detail: 'Perimeter vehicle governance connected directly to operator command desks.',
        items: [
          'Automatic Number Plate Recognition (ANPR) and barrier/bollard integration',
          'Unified alarm management and security control room video walls',
          'Hardened IP security VLANs aligned with cybersecurity best practices',
        ],
      },
    ],
    standards: ['Unified VMS & Access Integration', 'Hardened IP Security Segmentation', 'ISO 11064 Control Room Ergonomics'],
    sectors: [
      { name: 'Hospitality & Healthcare', relevance: 'Discreet, high-coverage surveillance, guest/staff access control and visitor workflows.' },
      { name: 'Enterprise', relevance: 'Campus-wide access control, visitor management, ANPR parking and lobby security.' },
      { name: 'Government', relevance: 'Critical infrastructure perimeter protection, thermal imaging and centralised security operations.' },
      { name: 'Data Centres & Hyperscalers', relevance: 'Multi-factor physical access, mantraps, cage security and continuous white-space monitoring.' },
    ],
    partners: ['Axis', 'Milestone', 'Pelco', 'HID', 'Lenel', 'Hikvision', 'Dahua', 'ASSA ABLOY'],
    faqs: [
      {
        question: 'Can you integrate existing access control and CCTV into a single management platform?',
        answer:
          'Yes. Where existing hardware supports open standards, we integrate multi-vendor cameras and access controllers into unified VMS and security management platforms.',
      },
      {
        question: 'Do you design the storage, network and control room alongside the cameras?',
        answer:
          'Yes. We calculate bandwidth, PoE budgets, retention storage and design the supporting network and security control room as part of one package.',
      },
      {
        question: 'Do you provide ANPR and visitor management for corporate campuses and hotels?',
        answer:
          'Yes. We deploy ANPR vehicle access, barrier integration, lobby turnstiles and digital visitor management tailored to your site workflows.',
      },
      {
        question: 'How do you protect IP cameras and access controllers from cyber threats?',
        answer:
          'We isolate physical security devices on dedicated, firewall-policed VLANs with hardened credentials and zero-trust access controls.',
      },
    ],
    relatedSlugs: ['av-iptv-control-rooms', 'cybersecurity', 'structured-cabling'],
  },
  {
    slug: 'av-iptv-control-rooms',
    num: '07',
    name: 'AV, IPTV & Control Rooms',
    formValue: 'AV, IPTV & Control Rooms',
    path: '/services/av-iptv-control-rooms/',
    seoTitle: 'AV Solutions & Control Rooms Dubai | BR Technology',
    seoDescription:
      'Enterprise AV solutions, hospitality IPTV/HITV, video walls, digital signage and ISO 11064-informed control rooms in Dubai & UAE.',
    primaryKeyword: 'AV solutions Dubai',
    shortDesc:
      'Meeting, ballroom and command environments where sight, sound and control are engineered together.',
    outcome: 'spaces that present, decide and operate without friction.',
    h1Lead: 'AV, IPTV & control room',
    h1Accent: 'solutions in Dubai & UAE.',
    heroSummary:
      'From executive boardrooms, ballrooms and hospitality IPTV/HITV to 24/7 NOC/SOC video walls and ISO 11064-informed ergonomic control rooms—engineered for effortless operation.',
    challengeHeading: 'Why complex AV and command spaces fail in daily use',
    challengeParagraphs: [
      'Boardrooms with unreliable conferencing, ballrooms with awkward audio zoning, or control rooms built without ergonomic line-of-sight planning create friction every day.',
      'When AV, IPTV and control room packages are designed separately from the IP network and acoustics, users struggle with latency, compatibility issues and support bottlenecks.',
    ],
    solutionHeading: 'Sight, sound, IPTV and command environments engineered as one system',
    solutionParagraphs: [
      'BR Technology designs, integrates and commissions complete AV-over-IP, unified collaboration, hospitality IPTV/HITV, digital signage and 24/7 command centre environments.',
      'Every room and control desk is programmed with intuitive touch-panel automation and backed by the underlying structured cabling and network QoS.',
    ],
    capabilities: [
      {
        title: 'Meeting, Ballroom AV & Unified Collaboration',
        detail: 'Seamless video conferencing, acoustic clarity and one-touch room automation.',
        items: [
          'Executive boardrooms, huddle spaces and divisible ballroom AV',
          'Microsoft Teams / Zoom Rooms, wireless presentation and DSP audio',
          'Touch-panel control automation for lighting, shades and AV routing',
        ],
      },
      {
        title: 'IPTV / HITV, Digital Signage & Background Music',
        detail: 'High-definition IP media distribution and ambient audio across large estates.',
        items: [
          'Hospitality IPTV / HITV head-end, middleware and branded guest UI',
          'Enterprise digital signage networks across lobbies and public zones',
          'Centralised multi-zone Background Music (BGM) and PA integration',
        ],
      },
      {
        title: 'ISO 11064-Informed Control Rooms & Video Walls',
        detail: '24/7 mission-critical command centres designed around operator performance.',
        items: [
          'Narrow-pixel LED and LCD video walls with multi-source processors',
          'KVM-over-IP matrix switching and operator desk integration',
          'ISO 11064-informed ergonomics, sightlines, lighting and console layouts',
        ],
      },
    ],
    standards: ['ISO 11064 Control Room Ergonomics', 'AV-over-IP Standards', 'Enterprise QoS Media Delivery'],
    sectors: [
      { name: 'Hospitality & Healthcare', relevance: 'Ballroom AV, HITV/IPTV, digital signage and centralised background music across resorts.' },
      { name: 'Government', relevance: 'Courtroom AV, digital recording, situational awareness hubs and public-sector command centres.' },
      { name: 'Banking & Finance', relevance: 'Executive collaboration suites, trading/operations walls and NOC/SOC command centres.' },
      { name: 'Enterprise', relevance: 'Experience centres, auditoriums, town-hall spaces and smart meeting rooms.' },
    ],
    partners: ['Crestron', 'Barco', 'Christie', 'Samsung', 'Bose', 'Shure', 'Jabra'],
    faqs: [
      {
        question: 'Do you design and build complete 24/7 NOC and SOC control rooms?',
        answer:
          'Yes. We deliver complete command centres—including fit-out coordination, ISO 11064-informed ergonomic layouts, narrow-pixel LED video walls, KVM-over-IP and operator workstations.',
      },
      {
        question: 'Can you deliver hospitality IPTV / HITV for large hotels and resorts?',
        answer:
          'Yes. We engineer and deploy end-to-end IPTV/HITV head-end and distribution systems integrated with your converged IP network and Property Management System (PMS).',
      },
      {
        question: 'What collaboration platforms do your meeting rooms support?',
        answer:
          'Our room designs support standard enterprise platforms including Microsoft Teams Rooms, Zoom Rooms and BYOD wireless presentation with integrated DSP audio.',
      },
      {
        question: 'Do you provide custom control programming and post-handover support?',
        answer:
          'Yes. We handle control system programming, user training and ongoing preventive maintenance.',
      },
    ],
    relatedSlugs: ['smart-building-hospitality', 'physical-security', 'network-and-wireless'],
  },
  {
    slug: 'smart-building-hospitality',
    num: '08',
    name: 'Smart Building & Hospitality',
    formValue: 'Smart Building & Hospitality',
    path: '/services/smart-building-hospitality/',
    seoTitle: 'Smart Building & Hospitality Solutions UAE | BR Technology',
    seoDescription:
      'Smart building solutions in the UAE: BMS, IoT, guest room management (GRMS), energy management, mobile access and PMS integration on an IP backbone.',
    primaryKeyword: 'smart building solutions UAE',
    shortDesc:
      'BMS, IoT and guest room automation on an IP backbone, bringing comfort for guests plus control and energy insight for operators.',
    outcome: 'efficient buildings and a seamless guest experience.',
    h1Lead: 'Smart building & hospitality',
    h1Accent: 'technology in the UAE.',
    heroSummary:
      'Unified BMS, IoT, Guest Room Management Systems (GRMS), energy management and mobile access built on a converged IP backbone—elevating guest comfort while giving operators real-time efficiency.',
    challengeHeading: 'Unifying guest experience with building energy efficiency',
    challengeParagraphs: [
      'Hotels, resorts, commercial towers and healthcare facilities in the UAE balance high expectations for occupant comfort against demanding energy and operational efficiency targets.',
      'When lighting, HVAC, curtains, door locks, BMS and PMS run as disconnected silos, engineering teams lose visibility and guests experience inconsistent room controls.',
    ],
    solutionHeading: 'One IP backbone connecting rooms, building automation and operations',
    solutionParagraphs: [
      'BR Technology integrates Building Management Systems (BMS), IoT sensors and Guest Room Management Systems (GRMS) onto a unified IP architecture.',
      'From automated welcome scenes and mobile key access to real-time energy dashboards and housekeeping/engineering workflows, every system works together seamlessly.',
    ],
    capabilities: [
      {
        title: 'Guest Room Management Systems (GRMS)',
        detail: 'Intuitive in-room comfort integrated with occupancy and hospitality workflows.',
        items: [
          'Integrated lighting scenes, HVAC, motorised curtains and presence detection',
          'Bespoke glass/tactile switches, bedside panels and Do-Not-Disturb / Make-Up-Room indicators',
          'PMS integration for automated check-in/check-out energy setbacks',
        ],
      },
      {
        title: 'BMS, IoT & Energy Management',
        detail: 'Real-time visibility and automated control across commercial and hospitality estates.',
        items: [
          'Centralised Building Management Systems (BMS) and IoT telemetry',
          'Sub-metering, HVAC optimisation and energy management dashboards',
          'Converged IP backbone architecture reducing separate field cabling',
        ],
      },
      {
        title: 'Mobile Access & Operational Workflows',
        detail: 'Connected journeys for guests, patients, tenants and facility teams.',
        items: [
          'Mobile key access, smart locks and lift/corridor integration',
          'Front-office, engineering and housekeeping workflow integration',
          'Unified interface with IPTV/HITV and in-room collaboration',
        ],
      },
    ],
    standards: ['IP-Converged BMS / GRMS', 'PMS & Mobile Access Integration', 'Energy Efficiency Telemetry'],
    sectors: [
      { name: 'Hospitality & Healthcare', relevance: '1,000+ key resorts, luxury hotels and smart patient rooms with GRMS, IPTV and mobile access.' },
      { name: 'Enterprise', relevance: 'Smart offices, PoE lighting, occupancy analytics and energy-managed campuses.' },
      { name: 'Government', relevance: 'Sustainable, centrally monitored public buildings aligned with regional efficiency goals.' },
      { name: 'Data Centres & Hyperscalers', relevance: 'Facility environmental telemetry and BMS integration alongside DCIM.' },
    ],
    partners: ['Interel', 'VingCard Elsafe', 'ASSA ABLOY', 'Schneider Electric', 'ABB', 'Crestron'],
    faqs: [
      {
        question: 'Can GRMS integrate directly with our hotel PMS and mobile access locks?',
        answer:
          'Yes. We integrate GRMS with leading Property Management Systems (PMS) and mobile-access door locks so rooms automatically set welcome scenes on check-in and energy-saving modes when vacant.',
      },
      {
        question: 'How does an IP-converged smart building architecture reduce costs?',
        answer:
          'Running BMS, GRMS, IPTV, Wi-Fi and security over a single structured IP backbone eliminates duplicate cabling, simplifies maintenance and enables unified energy monitoring.',
      },
      {
        question: 'Can you deliver turnkey ICT + GRMS + AV for large 1,000+ key resorts?',
        answer:
          'Yes. Our team has proven experience delivering converged network, HITV/IPTV, ballroom AV, background music, physical security and room automation across multi-building hospitality estates.',
      },
      {
        question: 'Do you support retrofits as well as new-build developments?',
        answer:
          'Yes. We assess existing cabling and MEP interfaces to design phased smart-building upgrades with minimal disruption to live operations.',
      },
    ],
    relatedSlugs: ['av-iptv-control-rooms', 'structured-cabling', 'network-and-wireless'],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
