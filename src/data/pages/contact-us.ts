import type { PageHeroConfig, SectionCopy } from '@/types/page';
import type { PageSeo } from '@/types/seo';
import { ROUTES } from '@/constants/routeConstants';

export const CONTACT_US_PAGE = {
  seo: {
    title: 'Contact Our IT Company',
    description:
      'Contact Lead Wisdom Solutions in Bengaluru or Paris to discuss a digital product, software project or technology solution. Email contact@leadwisdoms.com.',
    path: ROUTES.CONTACT,
  } satisfies PageSeo,
  hero: {
    eyebrow: 'Contact Us',
    title: 'Get In Touch',
    subtitle:
      'Have a product idea, a project or a question? Talk to our team in Bengaluru or Paris.',
  } satisfies PageHeroConfig,
  form: {
    title: 'Send us a message',
    intro: 'Tell us a little about what you need and the right person will get back to you.',
  } satisfies SectionCopy,
  emailCard: {
    title: 'Email us directly',
    lead: 'Or email us directly at:',
  },
  officesTitle: 'Our offices',
  company: {
    title: 'Lead Wisdom Solutions',
    hoursLabel: 'Working hours',
    socialLabel: 'Follow us',
  },
  map: {
    title: 'Our Bengaluru office',
    address: '45/3, Mahatma Gandhi Rd, Bengaluru, Karnataka 560025',
    directionsLabel: 'Open in Google Maps',
    directionsHref:
      'https://www.google.com/maps/search/?api=1&query=45%2F3+Mahatma+Gandhi+Rd+Bengaluru+560025',
    image: {
      src: '/maps/bengaluru.webp',
      alt: 'Map of Bengaluru and the surrounding area, with the Lead Wisdom Solutions office marked in the city centre',
      width: 1200,
      height: 520,
    },
    attribution: 'Map data © OpenStreetMap contributors',
  },
  labels: {
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    callOffice: (city: string, phone: string) => `Call our ${city} office at ${phone}`,
  },
} as const;
