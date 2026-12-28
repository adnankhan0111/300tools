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
    href: '/image-tools/image-compressor/',
    tags: 'WebP · JPEG · PNG · Target KB · Batch ZIP',
    description:
      'Compress and convert JPG, PNG, and WebP images locally in your browser. Hit exact KB targets, compare before/after, and strip EXIF metadata.',
  },
  {
    slug: 'image-resizer',
    index: '[02]',
    name: 'Image Resizer & Cropper',
    shortName: 'Image Resizer',
    href: '/image-tools/image-resizer/',
    tags: 'px / cm / in (DPI) · Circle Crop · Presets',
    description:
      'Resize images by exact pixels, cm/mm/inches (DPI), or percentage, and crop to rectangle, circle, or rounded corners locally.',
  },
  {
    slug: 'exif-remover',
    index: '[03]',
    name: 'EXIF Metadata Viewer & Scrubber',
    shortName: 'EXIF Remover',
    href: '/image-tools/exif-remover/',
    tags: 'GPS Removal · Lossless JPG · Camera Info · Privacy',
    description:
      'Inspect hidden GPS coordinates, camera model, and timestamps inside photos, then strip all EXIF metadata losslessly in one click.',
  },
  {
    slug: 'webp-avif-converter',
    index: '[04]',
    name: 'PNG to WebP / AVIF Batch Converter',
    shortName: 'WebP / AVIF Converter',
    href: '/image-tools/webp-avif-converter/',
    tags: 'WebP · AVIF · PNG · JPG · SVG · Batch ZIP',
    description:
      'Bulk convert PNG, JPG, and SVG images into lightweight WebP or AVIF assets locally in your browser for faster Core Web Vitals.',
  },
  {
    slug: 'image-rotator',
    index: '[05]',
    name: 'Image Rotate, Flip & Straighten',
    shortName: 'Image Rotator',
    href: '/image-tools/image-rotator/',
    tags: '90° Rotate · Mirror · Horizon Straighten · Batch ZIP',
    description:
      'Rotate photos 90°/180°, flip horizontally or vertically, and straighten crooked horizons with custom angles 100% locally.',
  },
  {
    slug: 'images-to-pdf',
    index: '[06]',
    name: 'Images to PDF (JPG / PNG to PDF)',
    shortName: 'Images to PDF',
    href: '/image-tools/images-to-pdf/',
    tags: 'Multi-Page PDF · A4 / Letter · Target KB · 2-Up ID',
    description:
      'Combine multiple JPG, PNG, and WebP photos into a clean, print-ready PDF locally with drag reorder, 2-up ID mode, and target KB/MB compression.',
  },
  {
    slug: 'jpg-png-converter',
    index: '[07]',
    name: 'JPG ↔ PNG Instant Converter',
    shortName: 'JPG ↔ PNG Converter',
    href: '/image-tools/jpg-png-converter/',
    tags: 'PNG to JPG · JPG to PNG · Matte Fill · Batch ZIP',
    description:
      'Convert between JPG and PNG locally in one click with custom transparency matte fill, optional white-background cutout, and batch ZIP export.',
  },
];

export const upcomingImageTools = [
  {
    index: '[08]',
    name: 'Merge & Combine Images',
    tags: 'Side-by-Side · Vertical · ID Front & Back',
    description:
      'Stitch two or more photos horizontally or vertically—ideal for ID card front/back scans, comparisons, and screenshots.',
  },
  {
    index: '[09]',
    name: 'Blur, Pixelate & Redact Image',
    tags: 'Hide Faces · Redact Text · Privacy Brush',
    description:
      'Blur or pixelate sensitive faces, phone numbers, addresses, and license plates on photos locally before sharing.',
  },
  {
    index: '[10]',
    name: 'Image Watermark & Logo Stamper',
    tags: 'Text / Logo · Tile Grid · Batch ZIP',
    description:
      'Add custom text or transparent logo watermarks across single images or bulk folders locally with exact opacity and angle control.',
  },
];