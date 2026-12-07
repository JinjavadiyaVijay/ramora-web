// Company facts live here and nowhere else.
export const site = {
  name: 'Ramora Technologies',
  legalName: 'Ramora Technologies Pvt Ltd',
  tagline: 'Web, apps, AI and connected devices — built by one team.',
  description:
    'Ramora Technologies is a software and engineering company. We build web applications, mobile apps, AI-powered solutions and IoT systems — and the firmware, hardware and Bluetooth that make connected products work.',
  url: 'https://ramoradev.com',
  email: 'info@ramoradev.com',
  phone: '+91 93160 41187',
  address: {
    line1: 'The Spire 2, 8th Floor',
    city: 'Rajkot',
    region: 'Gujarat',
    postcode: '360005',
    country: 'India',
  },
  geo: '22.30°N 70.80°E',
  // Real profile URLs only. The footer shows this row once the list has entries.
  social: [] as { label: string; href: string }[],
};

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/services/', label: 'Services' },
  { href: '/how-we-work/', label: 'How we work' },
  { href: '/hire/', label: 'Hire' },
  { href: '/blog/', label: 'Blog' },
  { href: '/about/', label: 'About' },
] as const;
