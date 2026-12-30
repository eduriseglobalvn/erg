// Pictures carried over from the old site: ERG's own files (certificate samples, workbook and textbook covers) and the stock photos its pages used.
import type { ImageMetadata } from 'astro';
import ic3 from '@/assets/fields/ic3.jpg';
import mos from '@/assets/fields/mos.jpg';
import spark from '@/assets/fields/spark.jpg';
import cnttcb from '@/assets/fields/cnttcb.jpg';
import cnttnc from '@/assets/fields/cnttnc.jpg';

export type Pic = ImageMetadata;
const files = (glob: Record<string, ImageMetadata>) =>
  Object.entries(glob).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([, m]) => m);
const AI_BOOKS = files(import.meta.glob<ImageMetadata>('@/assets/ai/*.jpg', { eager: true, import: 'default' }));
const GS6_BOOKS = files(import.meta.glob<ImageMetadata>('@/assets/courses/gs6lv*.png', { eager: true, import: 'default' }));

// Stock photos the old pages hot-linked from Unsplash, now kept in src/assets/photos; the key is the file name.
export const PHOTOS = Object.fromEntries(
  Object.entries(import.meta.glob<ImageMetadata>('@/assets/photos/*.jpg', { eager: true, import: 'default' })).map(([path, m]) => [path.split('/').pop()!.replace('.jpg', ''), m]),
);

// Keyed by /linh-vuc-dao-tao/<slug>, same pictures as the old training-fields list.
export const FIELD_PICS: Record<string, Pic> = {
  'ic3-gs6': ic3, mos, 'tin-hoc-co-ban-nang-cao': cnttnc, 'lien-ket-dao-tao': PHOTOS.workshop, 'lap-trinh-thieu-nhi': PHOTOS.kids,
  'stem-robotics': PHOTOS.robot, 'tri-tue-nhan-tao': PHOTOS.ai, 'luyen-thi-hsg-tin-hoc': PHOTOS.code, 'tin-hoc-tre': PHOTOS.laptop, 'lap-trinh-thi-dau': PHOTOS.screen,
};

// Certificate scans: show them whole (contain), never cropped.
export const CERT_PICS = new Set<Pic>([ic3, mos, spark, cnttcb, cnttnc]);

// Keyed by course slug. `contain` keeps a certificate or book cover whole; `gallery` is shown under "Hình ảnh thực tế".
export const COURSE_PICS: Record<string, { pic: Pic; contain?: boolean; gallery?: ImageMetadata[]; galleryTitle?: string }> = {
  mos: { pic: mos, contain: true },
  'ic3-gs6': { pic: ic3, contain: true, gallery: GS6_BOOKS, galleryTitle: 'Vở bài tập ôn luyện IC3 GS6' },
  'ic3-spark-gs6': { pic: spark, contain: true },
  'cntt-co-ban': { pic: cnttcb }, 'cntt-nang-cao': { pic: cnttnc },
  'lap-trinh-scratch': { pic: PHOTOS.kids }, 'lap-trinh-python-thieu-nhi': { pic: PHOTOS.code },
  'kdc-tieu-hoc': { pic: PHOTOS.kids }, 'kdc-thcs': { pic: PHOTOS.security }, 'kdc-thpt': { pic: PHOTOS.laptop },
  'cloud-admin': { pic: PHOTOS.network }, 'devops-engineer': { pic: PHOTOS.screen }, 'cloud-architect': { pic: PHOTOS.network },
  'hoc-cung-ai': { pic: AI_BOOKS[0], contain: true, gallery: AI_BOOKS, galleryTitle: 'Bộ sách Học cùng AI, lớp 1 đến lớp 12' },
};
