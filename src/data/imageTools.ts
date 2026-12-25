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
      'Compress and convert JPG, PNG, and WebP images locally in your browser. Hit exact KB targets, compare before/after, and strip EXIF metadata.',
  },
  {
    slug: 'image-resizer',
    index: '[02]',
    name: 'Image Resizer & Cropper',
    shortName: 'Image Resizer',
    href: '/image-tools/image-resizer',
    tags: 'Exact Pixels · Percentage · Visual Crop · Social Presets',
    description:
      'Resize images to exact pixel dimensions or percentages, apply social media presets, and visually crop to 1:1, 16:9, or 4:5 ratios locally.',
  },
];

export const upcomingImageTools = [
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
  {
    index: '[05]',
    name: 'Image Rotate, Flip & Straighten',
    tags: '90° Rotate · Mirror · Lossless',
    description:
      'Rotate, flip horizontally or vertically, and batch-orient photos locally without server uploads.',
  },
];