// All content sourced from the PS Technologies brochure.
import {
  Layers,
  Scissors,
  ShieldCheck,
  Thermometer,
  FileStack,
  Combine,
  Zap,
  Box,
  Car,
  CircuitBoard,
  HeartPulse,
  Plane,
  Cpu,
  Wifi,
  Monitor,
  Cable,
  Workflow,
  Plug,
} from 'lucide-react'

// Verified Unsplash CDN images (royalty-free).
const u = (id, w = 1100) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  heroElectronics: u('1518770660439-4636190af475', 800),
  heroAutomotive: u('1565043666747-69f6646db940', 800),
  heroMedical: u('1579154204601-01588f351e67', 800),
  heroRobotics: u('1605152276897-4f618f831968', 800),
  about: u('1567789884554-0b844b597180', 1000),
  aboutAlt: u('1530124566582-a618bc2615dc', 800),
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact', href: '#contact' },
]

export const PILLARS = [
  { label: 'Tapes', icon: Layers },
  { label: 'Die-Cut Components', icon: Scissors },
  { label: 'Shielding Gaskets', icon: ShieldCheck },
  { label: 'Adhesive Products', icon: Combine },
]

export const COMMITMENTS = [
  {
    title: 'Industry-Wise Solutions',
    desc: 'Customized adhesive solutions engineered for the unique demands of every industrial sector.',
    icon: Workflow,
  },
  {
    title: 'Premium Materials',
    desc: 'Sourced from global leaders to guarantee consistent, high-performance results.',
    icon: Box,
  },
  {
    title: 'Precision Engineering',
    desc: 'Quality assurance and precision engineering built into every converted product.',
    icon: ShieldCheck,
  },
  {
    title: 'End-To-End Support',
    desc: 'A true one-stop partner — from concept and design all the way to delivery.',
    icon: Combine,
  },
]

export const PORTFOLIO = [
  'Adhesive Tapes (Specialized & Standard)',
  'Custom Die-Cut Products',
  'Shielding Gaskets & EMI/RFI Solutions',
  'Thermal Management Tapes',
  'Surface Protection & Masking Films',
  'Double-Sided, Transfer & Single-Coated Adhesives',
]

export const STRENGTHS = [
  {
    title: 'Wide Range of Adhesives',
    desc: 'Acrylic, Rubber, Silicone and Conductive systems for every bond.',
  },
  {
    title: 'Advanced Materials',
    desc: 'Foams, Foils, Films, Fabrics and Non-wovens.',
  },
  {
    title: 'Custom Solutions',
    desc: 'Engineered for harsh environments, high temperatures and critical applications.',
  },
]

export const STATS = [
  { value: 8, suffix: '+', label: 'Product Categories' },
  { value: 4, suffix: '', label: 'Core Industries Served' },
  { value: 100, suffix: '%', label: 'ISO-Certified Quality' },
  { value: 360, suffix: '°', label: 'End-to-End Support' },
]

const FORMATS = ['Rolls', 'Sheets', 'Custom Die-Cut', 'With Liner Options']

export const PRODUCTS = [
  {
    name: 'Specialized Tapes',
    desc: 'High-performance PSA tapes for bonding, sealing and masking.',
    icon: Layers,
    image: u('1597852074816-d933c7d2b988', 700),
    long:
      'Our specialized pressure-sensitive adhesive (PSA) tapes are engineered for high-performance bonding, sealing and masking across every industrial segment. Available with acrylic, rubber and silicone adhesive systems on a wide range of carriers to suit your exact application.',
    features: [
      'Acrylic, rubber & silicone adhesive options',
      'Excellent temperature & chemical resistance',
      'Reliable bonding, sealing and masking',
      'Multiple carrier and thickness choices',
    ],
    formats: FORMATS,
  },
  {
    name: 'Die-Cut Products',
    desc: 'Precision-cut shapes for gaskets, pads and insulators.',
    icon: Scissors,
    image: u('1530124566582-a618bc2615dc', 700),
    long:
      'Custom precision die-cutting delivers exact shapes for gaskets, pads, insulators and seals. We convert foams, foils, films and fabrics to your drawing with tight tolerances — ideal for dust, water and air-leakage prevention.',
    features: [
      'Custom shapes cut to your specification',
      'Tight tolerances & repeatable precision',
      'Gaskets, pads, insulators & spacers',
      'Foam, foil, film & fabric materials',
    ],
    formats: FORMATS,
  },
  {
    name: 'Shielding Gaskets',
    desc: 'EMI/RFI shielding with conductive materials.',
    icon: ShieldCheck,
    image: u('1518770660439-4636190af475', 700),
    long:
      'EMI/RFI shielding gaskets manufactured with conductive materials to protect sensitive electronics from electromagnetic interference. Available in conductive foils, fabrics and elastomers for superior shielding effectiveness.',
    features: [
      'Superior EMI/RFI shielding effectiveness',
      'Conductive foils, fabrics & elastomers',
      'Grounding & signal-integrity protection',
      'Custom die-cut to PCB & enclosure shapes',
    ],
    formats: FORMATS,
  },
  {
    name: 'Thermal Interface Materials',
    desc: 'Heat dissipation tapes and pads for thermal management.',
    icon: Thermometer,
    image: u('1517420704952-d9f39e95b43e', 700),
    long:
      'Thermal interface materials (TIMs) — including heat-dissipation tapes and pads — efficiently transfer heat away from critical components. Designed to fill air gaps and improve reliability in high-power electronic assemblies.',
    features: [
      'Efficient heat dissipation & gap filling',
      'Electrically insulating options',
      'Improves component life & reliability',
      'Pads, tapes & die-cut formats',
    ],
    formats: FORMATS,
  },
  {
    name: 'Protective & Masking Films',
    desc: 'Surface protection and clean-removal solutions.',
    icon: FileStack,
    image: u('1607166452427-7e4477079cb9', 700),
    long:
      'Surface protection and masking films guard finished surfaces during manufacturing, handling and transport. Engineered for clean, residue-free removal — perfect for painting, powder coating and high-finish components.',
    features: [
      'Clean removal with no adhesive residue',
      'Protects high-finish surfaces',
      'For painting & powder-coating masking',
      'Various tack levels & thicknesses',
    ],
    formats: FORMATS,
  },
  {
    name: 'Double-Sided & Transfer Tapes',
    desc: 'Strong, reliable bonding for a wide range of applications.',
    icon: Combine,
    image: u('1567789884554-0b844b597180', 700),
    long:
      'Double-sided, transfer and single-coated adhesives provide strong, reliable bonding for mounting, laminating and assembly. Ideal where a clean, fastener-free bond is required between two surfaces.',
    features: [
      'High-bond double-sided & transfer tapes',
      'Clean, fastener-free assembly',
      'Excellent for laminating & mounting',
      'Acrylic & rubber adhesive systems',
    ],
    formats: FORMATS,
  },
  {
    name: 'Conductive & Grounding Tapes',
    desc: 'Ensures conductivity, grounding and anti-static performance.',
    icon: Zap,
    image: u('1591488320449-011701bb6704', 700),
    long:
      'Electrically conductive and grounding tapes ensure reliable conductivity, grounding and anti-static performance. Built with copper/aluminium foils and conductive adhesives for electronics and shielding applications.',
    features: [
      'Conductive copper & aluminium foils',
      'Reliable grounding & anti-static / ESD',
      'Conductive pressure-sensitive adhesive',
      'For EMI shielding & circuit applications',
    ],
    formats: FORMATS,
  },
  {
    name: 'VHB & Structural Bonding',
    desc: 'High-strength bonding for the most demanding applications.',
    icon: Box,
    image: u('1620714223084-8fcacc6dfd8d', 700),
    long:
      'VHB and structural bonding tapes deliver permanent, high-strength bonds that replace rivets, screws and welds. Excellent durability under vibration, temperature and weather for the most demanding applications.',
    features: [
      'Permanent, high-strength structural bond',
      'Replaces mechanical fasteners',
      'Withstands vibration & temperature',
      'Weather & UV resistant',
    ],
    formats: FORMATS,
  },
]

export const INDUSTRIES = [
  {
    id: 'automotive',
    name: 'Automotive',
    icon: Car,
    image: u('1565043666747-69f6646db940', 900),
    tagline: 'Bonding, damping and shielding for modern & EV platforms.',
    applications: [
      'Interior Trim Bonding',
      'Emblem Attachment',
      'Wire Harnessing',
      'Vibration Damping',
      'Sealing Solutions',
      'EMI Shielding for Electronics',
      'Battery & EV Component Applications',
    ],
    products: [
      'VHB Acrylic Foam Tapes',
      'Die-Cut Foam Gaskets',
      'Conductive Shielding Tapes for ECUs',
      'Masking Tapes for Painting',
      'Thermal Management Tapes',
    ],
    benefits: [
      'Excellent vibration resistance (lower NVH)',
      'High-temperature tolerance (-40°C to +150°C+)',
      'Lightweight bonding for better efficiency & EV range',
      'Replaces mechanical fasteners — faster assembly',
      'Enhanced durability & long service life',
    ],
  },
  {
    id: 'electronics',
    name: 'Electronics & Electrical',
    icon: CircuitBoard,
    image: u('1518770660439-4636190af475', 900),
    tagline: 'Precision, protection and reliability in advanced electronics.',
    applications: [
      'Component Mounting',
      'EMI/RFI Shielding',
      'Display Bonding',
      'Cable Wrapping',
      'PCB Protection',
      'Grounding',
    ],
    products: [
      'EMI Shielding Tapes & Conductive Gaskets',
      'Die-Cut Insulating Pads & TIMs',
      'Optically Clear & Light-Blocking Tapes',
      'Anti-Static & ESD Protection Tapes',
      'Polyimide (Kapton) High-Temp Tapes',
    ],
    benefits: [
      'Superior shielding effectiveness',
      'Precise die-cuts for miniaturization',
      'Reliable performance in compact devices',
    ],
  },
  {
    id: 'medical',
    name: 'Medical & Healthcare',
    icon: HeartPulse,
    image: u('1579154204601-01588f351e67', 900),
    tagline: 'Skin-friendly, compliant solutions for healthcare devices.',
    applications: [
      'Device Assembly',
      'Skin-Contact Tapes',
      'Sterile Packaging',
      'Electrode Attachment',
      'Surgical Drapes',
    ],
    products: [
      'Medical-Grade Hypoallergenic Tapes',
      'Breathable & Conformable Die-Cut Patches',
      'Biocompatible Shielding & Grounding',
      'Sterilization-Resistant Films & Tapes',
      'Double-Sided Transfer Tapes for Laminates',
    ],
    benefits: [
      'Skin-friendly & hypoallergenic',
      'Compliant with medical standards',
      'Reliable, biocompatible performance',
    ],
  },
  {
    id: 'aerospace',
    name: 'Aerospace & Defence',
    icon: Plane,
    image: u('1436491865332-7a61a109cc05', 900),
    tagline: 'Reliability under the most extreme conditions.',
    applications: [
      'Lightweight Structural Bonding',
      'Vibration Damping',
      'Thermal Insulation',
      'EMI Shielding',
      'Extreme Environment Sealing',
    ],
    products: [
      'High-Temperature Silicone & Acrylic Tapes',
      'Flame-Retardant Die-Cut Gaskets',
      'Conductive & Non-Conductive Shielding',
      'Low-Outgassing Materials',
      'Structural VHB-Style Bonding Tapes',
    ],
    benefits: [
      'Significant weight reduction',
      'Reliability under temperature, altitude & vibration',
      'Engineered for mission-critical demands',
    ],
  },
]

export const ELECTRONICS_USECASES = [
  { label: 'Component Mounting', icon: Cpu },
  { label: 'EMI/RFI Shielding', icon: Wifi },
  { label: 'Display Bonding', icon: Monitor },
  { label: 'Cable Wrapping', icon: Cable },
  { label: 'PCB Protection', icon: CircuitBoard },
  { label: 'Grounding', icon: Plug },
]
