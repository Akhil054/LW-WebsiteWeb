import type { CompanyConfig } from '@/types/company';

export const COMPANY: CompanyConfig = {
  brandName: 'Lead Wisdom Solutions',
  shortName: 'LeadWisdom',
  legalName: 'Lead Wisdom Pvt Ltd.',
  email: 'contact@leadwisdoms.com',
  tagline:
    'Lead Wisdom Solutions builds scalable digital products and customized technology solutions that help businesses transform, innovate and grow.',
  workingHours: {
    text: 'Mon–Fri, 9:30 AM – 6:30 PM IST',
    isDemo: true,
  },
  offices: [
    {
      id: 'paris',
      postal: {
        streetAddress: '8 rue Pasteur',
        addressLocality: 'Ferrières-en-Brie',
        postalCode: '77164',
        addressCountry: 'FR',
      },
      city: 'Paris',
      country: 'France',
      addressLines: ['8 rue Pasteur', 'Ferrières-en-Brie 77164', 'France'],
      phoneDisplay: '+33 3375504829',
      phoneHref: 'tel:+333375504829',
    },
    {
      id: 'bengaluru',
      postal: {
        streetAddress: '45/3, Mahatma Gandhi Rd',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560025',
        addressCountry: 'IN',
      },
      city: 'Bengaluru',
      country: 'India',
      addressLines: ['45/3, Mahatma Gandhi Rd', 'Bengaluru, Karnataka 560025', 'India'],
      phoneDisplay: '+91 8177877738',
      phoneHref: 'tel:+918177877738',
    },
  ],
  social: [
    { network: 'linkedin', label: 'Lead Wisdom Solutions on LinkedIn', url: '' },
    { network: 'github', label: 'Lead Wisdom Solutions on GitHub', url: '' },
    { network: 'x', label: 'Lead Wisdom Solutions on X', url: '' },
  ],
  responseTimeNote:
    'Our team reviews every enquiry personally and will get back to you as soon as possible.',
};
