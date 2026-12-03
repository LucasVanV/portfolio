import type { Profile } from '../types/portfolio';

export const profile = {
  firstName: 'Lucas',
  lastName: 'Van Vooren',
  year: 2026,
  contacts: [
    {
      name: 'Email',
      label: 'lucas.vanvooren@outlook.com',
      href: 'mailto:lucas.vanvooren@outlook.com',
    },
    { name: 'GitHub', label: 'github.com/LucasVanV ↗', href: 'https://github.com/LucasVanV' },
    {
      name: 'LinkedIn',
      label: 'Lucas Van Vooren ↗',
      href: 'https://www.linkedin.com/in/lucas-van-vooren-26234b238/',
    },
  ],
} satisfies Profile;

export const fullName = `${profile.firstName} ${profile.lastName}`;
