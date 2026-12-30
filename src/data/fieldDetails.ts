import { FIELDS, FIELD_GROUPS, CONTACT } from '@/data/site';
import { TRAINING } from '@/data/trainingFields';

export type FieldDetail = {
  badge: string;
  h1: string;
  photoAlt: string;
  photoLabel: string;
  heading: string;
  overview: string;
  highlights: string[];
  audience: string[];
  modules: { title: string; text: string }[];
  outcomes: string[];
  assessment: string;
  faq: { q: string; a: string }[];
  facts: { k: string; v: string }[];
};

// No fees or opening dates are published; these rows send visitors to the hotline instead.
const ASK = [
  { k: 'Học phí', v: `Liên hệ ${CONTACT.hotline}` },
  { k: 'Khai giảng', v: 'Liên hệ để nhận lịch lớp gần nhất' },
];

// Facts known from the old site, per field slug.
const FACTS: Record<string, { cert?: string; content?: string; time?: string }> = {
  'ic3-gs6': { cert: 'IC3 Digital Literacy GS6 (Certiport, Hoa Kỳ)', content: 'Level 1 · Level 2 · Level 3', time: 'Luyện thi cấp tốc: 10 tuần / 30 buổi' },
  'tin-hoc-co-ban-nang-cao': { cert: 'Chứng chỉ Ứng dụng CNTT cơ bản & nâng cao', content: 'Cơ bản · Nâng cao', time: 'Cơ bản 15 buổi · Nâng cao 10 buổi (tối 2 - 4 - 6)' },
};

const mos: FieldDetail = {
  badge: 'Chứng chỉ MOS',
  h1: 'MOS – Microsoft Office Specialist',
  photoAlt: 'Ảnh minh họa chứng chỉ MOS',
  photoLabel: 'Ảnh: chứng chỉ Microsoft Office Specialist',
  heading: 'MOS là gì?',
  overview: 'MOS (Microsoft Office Specialist) là chứng chỉ Tin học Văn phòng Quốc tế, đánh giá năng lực sử dụng bộ công cụ Microsoft Office. Chứng chỉ này ngày càng phổ biến vì hỗ trợ trực tiếp cho học tập, tốt nghiệp, tuyển dụng và hiệu suất công việc.',
  highlights: [
    'Chuẩn kỹ năng văn phòng quốc tế trên Word, Excel và PowerPoint.',
    'Bài học đi thẳng vào thao tác thực tế, hạn chế lý thuyết rời rạc.',
    'Phù hợp với nhu cầu ra trường, đi làm và nâng cao năng suất cá nhân.',
  ],
  audience: [
    'Học sinh, sinh viên cần chứng chỉ tin học văn phòng.',
    'Nhân viên văn phòng muốn tăng tốc xử lý công việc.',
    'Ứng viên cần lợi thế trong hồ sơ tuyển dụng.',
  ],
  modules: [
    { title: 'Word', text: 'Định dạng tài liệu, bảng, tham chiếu và xuất bản.' },
    { title: 'Excel', text: 'Công thức, hàm, biểu đồ, lọc và phân tích dữ liệu.' },
    { title: 'PowerPoint', text: 'Bố cục slide, hình ảnh, biểu đồ và trình chiếu.' },
  ],
  outcomes: [
    'Soạn thảo tài liệu chuyên nghiệp bằng Word.',
    'Xử lý bảng tính, hàm, biểu đồ và dữ liệu bằng Excel.',
    'Thiết kế bài trình chiếu rõ ràng, thuyết phục bằng PowerPoint.',
  ],
  assessment: 'Học viên được luyện theo ngân hàng bài tập thao tác, thi thử và nhận phản hồi chi tiết trước khi thi chứng chỉ.',
  faq: [
    { q: 'MOS phù hợp với ai?', a: 'Học sinh, sinh viên cần chứng chỉ tin học văn phòng. Nhân viên văn phòng muốn tăng tốc xử lý công việc. Ứng viên cần lợi thế trong hồ sơ tuyển dụng.' },
    { q: 'Học MOS tại ERG nhận được gì?', a: 'Soạn thảo tài liệu chuyên nghiệp bằng Word. Xử lý bảng tính, hàm, biểu đồ và dữ liệu bằng Excel. Thiết kế bài trình chiếu rõ ràng, thuyết phục bằng PowerPoint.' },
    { q: 'Làm sao để được tư vấn chương trình MOS?', a: 'Phụ huynh và học viên có thể liên hệ ERG qua Zalo 0938.830.098 để được tư vấn lộ trình phù hợp với mục tiêu, độ tuổi và nền tảng hiện tại.' },
  ],
  facts: [
    { k: 'Chứng chỉ', v: 'Microsoft Office Specialist' },
    { k: 'Nhóm', v: FIELD_GROUPS.cert },
    { k: 'Nội dung', v: 'Word · Excel · PowerPoint' },
    { k: 'Thời lượng', v: 'Luyện thi cấp tốc: 10 tuần / 30 buổi' },
    ...ASK,
  ],
};

// Other fields: copy from the old site (trainingFields.ts); facts we have no source for are left as brackets.
const fromOld = (f: (typeof FIELDS)[number]): FieldDetail => {
  const t = TRAINING[f.slug];
  const x = FACTS[f.slug] ?? {};
  return {
    badge: t.badge,
    h1: f.title,
    photoAlt: `Ảnh minh họa ${f.title}`,
    photoLabel: `Ảnh: ${f.title}`,
    heading: `${f.title} là gì?`,
    overview: t.intro,
    highlights: t.highlights,
    audience: t.audience,
    modules: t.curriculum.map((text, i) => ({ title: `Phần ${i + 1}`, text })),
    outcomes: t.outcomes,
    assessment: t.assessment,
    faq: [
      { q: `${f.title} phù hợp với ai?`, a: t.audience.join(' ') },
      { q: `Học ${f.title} tại ERG nhận được gì?`, a: t.outcomes.join(' ') },
      { q: `Làm sao để được tư vấn chương trình ${f.title}?`, a: 'Phụ huynh và học viên có thể liên hệ ERG qua Zalo 0938.830.098 để được tư vấn lộ trình phù hợp với mục tiêu, độ tuổi và nền tảng hiện tại.' },
    ],
    facts: [
      ...(x.cert ? [{ k: 'Chứng chỉ', v: x.cert }] : []),
      { k: 'Nhóm', v: FIELD_GROUPS[f.group] },
      ...(x.content ? [{ k: 'Nội dung', v: x.content }] : []),
      { k: 'Thời lượng', v: x.time ?? 'Theo lộ trình tư vấn' },
      ...ASK,
    ],
  };
};

export const FIELD_DETAILS: Record<string, FieldDetail> = Object.fromEntries(
  FIELDS.map((f) => [f.slug, f.slug === 'mos' ? mos : fromOld(f)]),
);
