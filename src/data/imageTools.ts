export interface ImageToolItem {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  href: string;
  tags: string;
  description: string;
}

export const liveImageTools: ImageToolItem[] = [
  {
    slug: 'image-compressor',
    index: '[01]',
    name: 'Image Compressor & Converter',
    shortName: 'Image Compressor',
    href: '/image-tools/image-compressor',
    tags: 'WebP · JPEG · PNG · Batch · Zero Uploads',
    description:
      'Compress and convert JPG, PNG, and WebP images locally in your browser. Adjust quality, resize max width, and strip EXIF metadata instantly.',
  },
];

// Shown as non-clickable roadmap previews only until you have 3+ live tools (zero dead links)
export const upcomingImageTools = [
  {
    index: '[02]',
    name: 'Image Resizer & Cropper',
    tags: 'Exact Pixels · Aspect Ratios · Social Presets',
    description:
      'Resize images to exact pixel dimensions or crop to 1:1, 16:9, and 4:5 ratios locally without losing sharpness.',
  },
  {
    index: '[03]',
    name: 'EXIF Metadata Viewer & Scrubber',
    tags: 'GPS Removal · Camera Info · Privacy',
    description:
      'Inspect hidden GPS coordinates and camera metadata inside photos, then strip all metadata in one click.',
  },
  {
    index: '[04]',
    name: 'PNG to WebP / AVIF Batch Converter',
    tags: 'Next-Gen Formats · Core Web Vitals',
    description:
      'Bulk convert heavy PNG and JPG assets into lightweight WebP files ready for fast websites.',
  },
];