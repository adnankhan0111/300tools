export interface AuthorProfile {
  slug: string;
  name: string;
  role: string;
  tagline: string;
  href: string;
  url: string;
  personId: string;
  location: string;
  bio: string;
  extendedBio: string[];
  expertise: string[];
  socials: {
    instagram: string;
    facebook: string;
    linkedin: string;
  };
}

export const authors: AuthorProfile[] = [
  {
    slug: 'adnan-khan',
    name: 'Adnan Khan',
    role: 'Founder & Software Engineer',
    tagline: 'Building 100% client-side, zero-upload browser utilities at 300Tools.app',
    href: '/author/adnan-khan/',
    url: 'https://300tools.app/author/adnan-khan/',
    personId: 'https://300tools.app/author/adnan-khan/#person',
    location: 'India',
    bio: 'Adnan Khan is a software engineer and the founder of 300Tools.app. He designs fast, privacy-first browser utilities powered by HTML5 Canvas and modern web APIs so users can process private images and documents with zero server uploads.',
    extendedBio: [
      'Every utility and technical guide published on 300Tools.app is engineered and tested locally inside modern browsers—focusing on speed, verifiable Core Web Vitals, and zero-upload document privacy.',
      'Adnan writes weekly playbooks covering portal upload compliance, client-side image compression benchmarks, EXIF/GPS metadata privacy, and browser-native file workflows.',
    ],
    expertise: [
      'Client-Side Web Engineering',
      'HTML5 Canvas & Image Processing',
      'Browser Privacy & EXIF Security',
      'Core Web Vitals & Technical SEO',
      'Zero-Upload Document Workflows',
    ],
    socials: {
      instagram: 'https://www.instagram.com/adnankhan.swe/',
      facebook: 'https://www.facebook.com/adnanking.khan.731/',
      linkedin: 'https://www.linkedin.com/in/adnan-khan-104319233/',
    },
  },
];

export const primaryAuthor = authors[0];

export function getAuthorBySlug(slug: string): AuthorProfile {
  return authors.find((a) => a.slug === slug) ?? primaryAuthor;
}

export function buildAuthorPersonSchema(author: AuthorProfile) {
  return {
    '@type': 'Person',
    '@id': author.personId,
    name: author.name,
    url: author.url,
    jobTitle: author.role,
    description: author.bio,
    worksFor: {
      '@id': 'https://300tools.app/#organization',
      '@type': 'Organization',
      name: '300Tools.app',
      url: 'https://300tools.app/',
    },
    knowsAbout: author.expertise,
    sameAs: [
      author.socials.linkedin,
      author.socials.instagram,
      author.socials.facebook,
    ],
  };
}