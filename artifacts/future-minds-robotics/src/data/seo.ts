export const siteUrl = 'https://futuremindsrobotics.org';
export const ogImageUrl = `${siteUrl}/og-image.png`;

export type PageSeo = {
  path: string;
  title: string;
  description: string;
};

export const pages: PageSeo[] = [
  {
    path: '/',
    title: 'Future Minds Robotics',
    description:
      'Student-led robotics program in Monroe Township, New Jersey. Two teams share one workshop: FIRST LEGO League Team 62281 and the NASA Moon Base Challenge.',
  },
  {
    path: '/first-lego-league',
    title: 'FIRST LEGO League · Future Minds Robotics',
    description:
      'FIRST LEGO League Team 62281 in Monroe Township. High school students mentor grades 4–8 as they build, code, and take a LEGO robot to competition.',
  },
  {
    path: '/moon-base',
    title: 'Moon Base · Future Minds Robotics',
    description:
      'NASA Moon Base Challenge, High School Division, 2026–27. This Future Minds Robotics team is working on Power Generation and Storage.',
  },
  {
    path: '/sponsors',
    title: 'Sponsors · Future Minds Robotics',
    description:
      'Bioenno Power sponsors our NASA Moon Base Challenge team. Sponsors who support Future Minds Robotics competition teams in Monroe Township, New Jersey.',
  },
  {
    path: '/about',
    title: 'About · Future Minds Robotics',
    description:
      'Future Minds Robotics is a student-led program in Monroe Township, New Jersey, fiscally sponsored by Hack Club.',
  },
  {
    path: '/contact',
    title: 'Contact · Future Minds Robotics',
    description:
      'Email Future Minds Robotics at robotics.futureminds@gmail.com. The contact form opens an email draft and does not store messages on this site.',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy · Future Minds Robotics',
    description:
      'How Future Minds Robotics handles information on this website, including the contact form, donations, and Google Fonts. Last updated December 2026.',
  },
  {
    path: '/terms',
    title: 'Terms · Future Minds Robotics',
    description:
      'Basic terms for using the Future Minds Robotics website. Last updated December 2026.',
  },
];

export const notFoundSeo: PageSeo = {
  path: '/404',
  title: 'Page not found · Future Minds Robotics',
  description: 'That page is not on the Future Minds Robotics website.',
};

export function normalizePath(path: string) {
  if (!path) return '/';
  const trimmed = path.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function pageByPath(path: string): PageSeo {
  const normalized = normalizePath(path);
  return pages.find((page) => page.path === normalized) ?? notFoundSeo;
}

export function canonicalUrl(path: string) {
  const normalized = normalizePath(path);
  return normalized === '/' ? `${siteUrl}/` : `${siteUrl}${normalized}`;
}
