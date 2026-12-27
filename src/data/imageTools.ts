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
    tags: 'WebP · JPEG · PNG · Target KB · Batch ZIP',
    description:
      'Compress and convert JPG, PNG, and WebP images locally in your browser. Hit exact KB targets, compare before/after, and strip EXIF metadata.',
  },
  {
    slug: 'image-resizer',
    index: '[02]',
    name: 'Image Resizer & Cropper',
    shortName: 'Image Resizer',
    href: '/image-tools/image-resizer',
    tags: 'px / cm / in (DPI) · Circle Crop · Presets',
    description:
      'Resize images by exact pixels, cm/mm/inches (DPI), or percentage, and crop to rectangle, circle, or rounded corners locally.',
  },
  {
    slug: 'exif-remover',
    index: '[03]',
    name: 'EXIF Metadata Viewer & Scrubber',
    shortName: 'EXIF Remover',
    href: '/image-tools/exif-remover',
    tags: 'GPS Removal · Lossless JPG · Camera Info · Privacy',
    description:
      'Inspect hidden GPS coordinates, camera model, and timestamps inside photos, then strip all EXIF metadata losslessly in one click.',
  },
  {
    slug: 'webp-avif-converter',
    index: '[04]',
    name: 'PNG to WebP / AVIF Batch Converter',
    shortName: 'WebP / AVIF Converter',
    href: '/image-tools/webp-avif-converter',
    tags: 'WebP · AVIF · PNG · JPG · SVG · Batch ZIP',
    description:
      'Bulk convert PNG, JPG, and SVG images into lightweight WebP or AVIF assets locally in your browser for faster Core Web Vitals.',
  },
];

export const upcomingImageTools = [
  {
    index: '[05]',
    name: 'Image Rotate, Flip & Straighten',
    tags: '90° Rotate · Mirror · Lossless',
    description:
      'Rotate, flip horizontally or vertically, and batch-orient photos locally without server uploads.',
  },
  {
    index: '[06]',
    name: 'Image to Base64 & Data URI Encoder',
    tags: 'CSS / HTML Embed · Instant Copy',
    description:
      'Convert small icons and graphics into Base64 strings and ready-to-paste CSS or HTML data URIs locally.',
  },
  {
    index: '[07]',
    name: 'Image Color Palette Extractor',
    tags: 'HEX · RGB · Tailwind · Dominant Colors',
    description:
      'Extract dominant color palettes and copy HEX/RGB values from any photo or UI screenshot locally.',
  },
];