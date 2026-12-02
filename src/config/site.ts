// Company facts live here and nowhere else.
export const site = {
  name: 'Ramora Technologies',
  legalName: 'Ramora Technologies Pvt Ltd',
  tagline: 'The device and its app, built by one team.',
  description:
    'Ramora Technologies builds connected devices: embedded firmware, Bluetooth Low Energy, hardware, and the mobile and web software that talks to them.',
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
} as const;

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/services/', label: 'Services' },
  { href: '/how-we-work/', label: 'How we work' },
  { href: '/hire/', label: 'Hire' },
  { href: '/blog/', label: 'Blog' },
  { href: '/about/', label: 'About' },
] as const;
