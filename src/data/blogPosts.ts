export interface BlogPostItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  href: string;
  category: string;
  authorSlug: string;
  publishedAt: string; // YYYY-MM-DD
  updatedAt?: string; // YYYY-MM-DD
  publishedLabel: string;
  readTime: string;
  description: string;
  /** Optional 1200x675 (16:9) WebP/JPG cover stored in public/images/blog/ for Google Discover */
  heroImage?: string;
  heroImageAlt?: string;
  tags: string[];
  relatedToolSlugs: string[];
}

export const blogPosts: BlogPostItem[] = [
  {
    slug: 'prepare-id-photo-signature-under-200kb-privately',
    index: '[01]',
    title: 'How to Prepare Passport Photos, Signatures & ID Front/Back PDFs Under 200 KB Without Uploading Private Docs',
    shortTitle: 'Prepare ID, Photo & Signature Under 200 KB',
    href: '/blog/prepare-id-photo-signature-under-200kb-privately/',
    category: 'Privacy & Portal Playbook',
    authorSlug: 'adnan-khan',
    publishedAt: '2027-01-01',
    updatedAt: '2027-01-01',
    publishedLabel: 'Jan 1, 2027',
    readTime: '6 min read',
    description:
      'Step-by-step zero-upload workflow to resize passport photos, cut out transparent signatures, combine ID front/back scans, add KYC watermarks, and hit exact 50–200 KB portal caps locally.',
    heroImage: '/images/blog/prepare-id-photo-under-200kb.webp',
    heroImageAlt: 'Zero-upload browser workflow for passport photos, signatures, and ID front and back PDFs under 200 KB',
    tags: ['Passport Photo', 'ID Card PDF', 'Under 200 KB', 'Browser Privacy', 'KYC Watermark'],
    relatedToolSlugs: [
      'image-resizer',
      'jpg-png-converter',
      'merge-images',
      'image-watermark',
      'images-to-pdf',
      'image-compressor',
    ],
  },
];

export function getRelatedBlogPosts(currentSlug: string, count = 2): BlogPostItem[] {
  return blogPosts.filter((p) => p.slug !== currentSlug).slice(0, count);
}