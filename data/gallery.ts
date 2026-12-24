import type { Photo } from "@/lib/types";

const slugs = [
  "test-mahesh-navami-mahotsav", "test-mahesh-navami-mahotsav", "test-mahesh-navami-mahotsav",
  "test-raktdan-shivir-omerga", "test-raktdan-shivir-omerga", "test-box-cricket-spardha",
];

export const seedGallery: Photo[] = slugs.map((eventSlug, i) => ({
  src: `/gallery/test_${i + 1}.svg`, alt: `TEST फोटो ${i + 1}`, eventSlug, isTest: true,
}));
