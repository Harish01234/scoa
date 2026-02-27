import type { Stat, NavLink } from '@/types/index';

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Registration', href: '/#registration' },
  { label: 'Accreditation', href: '/accreditation' },
  { label: 'Location', href: '/#locations' },
  {
    label: 'More',
    href: '#',
    children: [
      { label: "Trainee's Support", href: '/trainees-support' },
      { label: 'Gallery', href: '/gallery' },
    ],
  },
  { label: 'Contact Us', href: '/contact' },
];
