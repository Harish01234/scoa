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

export const stats: Stat[] = [
  { value: '200K+', label: 'Total Enrollments', icon: 'users' },
  { value: '4.5★', label: 'Average Rating', icon: 'star' },
  { value: '2017', label: 'Running Since', icon: 'calendar' },
  { value: '30+', label: 'Training Locations', icon: 'map-pin' },
]