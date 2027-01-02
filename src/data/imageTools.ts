export interface ImageToolItem {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  href: string;
  tags: string;
  description: string;
  relatedSlugs?: string[];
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
    relatedSlugs: ['webp-avif-converter', 'image-resizer', 'jpg-png-converter'],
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
    relatedSlugs: ['image-rotator', 'image-compressor', 'images-to-pdf'],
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
    relatedSlugs: ['image-compressor', 'images-to-pdf', 'image-rotator'],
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
    relatedSlugs: ['jpg-png-converter', 'image-compressor', 'image-resizer'],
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
    relatedSlugs: ['image-resizer', 'images-to-pdf', 'exif-remover'],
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
    relatedSlugs: ['image-compressor', 'image-rotator', 'jpg-png-converter'],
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
    relatedSlugs: ['webp-avif-converter', 'image-compressor', 'images-to-pdf'],
  },
  {
    slug: 'merge-images',
    index: '[08]',
    name: 'Merge & Combine Images',
    shortName: 'Merge Images',
    href: '/image-tools/merge-images/',
    tags: 'Side-by-Side · Vertical · Grid · ID Front & Back',
    description:
      'Stitch two or more JPG, PNG, or WebP images horizontally, vertically, or in a grid locally with live preview, custom spacing, and zero uploads.',
    relatedSlugs: ['images-to-pdf', 'image-resizer', 'image-compressor'],
  },
  {
    slug: 'blur-redact-image',
    index: '[09]',
    name: 'Blur, Pixelate & Redact Image',
    shortName: 'Blur & Redact',
    href: '/image-tools/blur-redact-image/',
    tags: 'Blur Faces · Pixelate · Solid Blackout · Privacy Brush',
    description:
      'Blur faces, pixelate license plates, and permanently black out sensitive text on photos locally with box, oval, and brush tools—zero uploads.',
    relatedSlugs: ['exif-remover', 'merge-images', 'image-resizer'],
  },
  {
    slug: 'image-watermark',
    index: '[10]',
    name: 'Image Watermark & Logo Stamper',
    shortName: 'Watermark Tool',
    href: '/image-tools/image-watermark/',
    tags: 'Text / Logo · Tile Grid · Batch ZIP · Zero Uploads',
    description:
      'Add custom text or transparent PNG/SVG logo watermarks to single photos or bulk folders locally with 9-point placement, diagonal tiling, and free ZIP export.',
    relatedSlugs: ['blur-redact-image', 'image-compressor', 'image-resizer'],
  },
  {
    slug: 'color-palette-picker',
    index: '[11]',
    name: 'Image Color Palette & HEX Picker',
    shortName: 'Color Palette & HEX',
    href: '/image-tools/color-palette-picker/',
    tags: 'HEX / RGB / OKLCH · Loupe · Tailwind v4 · PNG Card',
    description:
      'Extract dominant color palettes and pick exact pixel HEX, RGB, HSL, OKLCH, and Tailwind CSS v4 tokens from any photo or screenshot locally.',
    relatedSlugs: ['jpg-png-converter', 'image-watermark', 'image-resizer'],
  },
];

/**
 * Returns `count` related live tools using a Hybrid Semantic + Circular Ring strategy:
 * 1. Top curated workflow match (`relatedSlugs[0]`) for visitor relevance.
 * 2. Circular Next & Prev neighbors so every tool (including the newest launch)
 *    receives guaranteed internal links—Tool [01] automatically links to Tool [N].
 * 3. Remaining curated slugs / forward ring fallback if `count > 3`.
 */
export function getRelatedImageTools(currentSlug: string, count = 3): ImageToolItem[] {
  const total = liveImageTools.length;
  if (total <= 1) return [];

  const idx = liveImageTools.findIndex((t) => t.slug === currentSlug);
  if (idx === -1) return liveImageTools.slice(0, count);

  const current = liveImageTools[idx];
  const picked: ImageToolItem[] = [];
  const seen = new Set<string>([currentSlug]);

  const addTool = (tool?: ImageToolItem) => {
    if (!tool || seen.has(tool.slug) || picked.length >= count) return;
    seen.add(tool.slug);
    picked.push(tool);
  };

  const curated = (current.relatedSlugs ?? [])
    .map((slug) => liveImageTools.find((t) => t.slug === slug))
    .filter((t): t is ImageToolItem => Boolean(t));

  // Slot 1: Primary semantic workflow match
  addTool(curated[0]);

  // Slots 2 & 3: Guaranteed bidirectional ring neighbors (eliminates orphans as hub scales)
  addTool(liveImageTools[(idx + 1) % total]);
  addTool(liveImageTools[(idx - 1 + total) % total]);

  // Additional curated matches (if count > 3 or a curated slot overlapped with a neighbor)
  for (const tool of curated.slice(1)) {
    addTool(tool);
  }

  // Fallback ring walk to fill any remaining slots
  for (let step = 2; step < total && picked.length < count; step++) {
    addTool(liveImageTools[(idx + step) % total]);
  }

  return picked;
}

export const upcomingImageTools = [
  {
    index: '[12]',
    name: 'Image to Base64 & Data URI Encoder',
    tags: 'CSS / HTML Embed · Instant Copy',
    description:
      'Convert small icons and graphics into Base64 strings and ready-to-paste CSS or HTML data URIs locally.',
  },
  {
    index: '[13]',
    name: 'SVG to PNG / JPG High-DPI Converter',
    tags: 'Vector to Raster · 1x–4x Scale · Transparent PNG',
    description:
      'Render crisp SVG logos and icons into high-resolution PNG, JPG, or WebP assets at exact pixel dimensions locally.',
  },
  {
    index: '[14]',
    name: 'Favicon & App Icon Pack Generator',
    tags: 'ICO · 16–512px PNG · Web Manifest ZIP',
    description:
      'Generate a complete multi-size favicon, Apple Touch Icon, and PWA icon ZIP bundle from one logo locally.',
  },
];