// Content per programme group. `tin-hoc-quoc-te` is written here; the other groups carry old-site copy from src/data/groups/<slug>.ts, and a group without a file falls back to bracketed placeholders.
import type { ImageMetadata } from 'astro';
import { PROGRAMS, CONTACT, type Program } from '@/data/site';
import truc from '@/assets/teachers/ngoxuantruc.jpg';
import nha from '@/assets/teachers/tranthanhnha.jpg';
import tuan from '@/assets/teachers/trantuongtuan.jpg';

export type Topic = 'all' | 'quocte' | 'mos' | 'mos3';
export type Course = {
  slug: string; title: string; level: string; text: string; facts: string; photo: string; tag: string; topic: Topic;
  heroFacts: { label: string; value: string }[];
  overviewTitle: string; overview: string; targets: string[];
  modules: { title: string; text: string }[];
  levels: { title: string; text: string }[];
  examIntro: string; benefits: string[];
  examRows: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
};
export type Stage = { month: string; title: string; text: string; chips: string[] };
export type Teacher = { name: string; years: string; role: string; certs: string[]; quote: string; photo: ImageMetadata };
export type Group = {
  topic: Topic;
  why: { title: string; text: string }[];
  whyEyebrow: string; whyTitle: string; whyText: string;
  coursesTitle: string;
  courses: Course[];
  steps: { month: string; title: string; text: string }[];
  stepsTitle: string; stepsText: string;
  certsTitle: string; certsHeading: string; certsText: string; certs: { title: string; text: string }[];
  ctaTitle: string; ctaText: string;
  roadmap: {
    title: string; text: string; eyebrow: string; heading: string; lead: string; stages: Stage[];
    rows: { stage: string; time: string; focus: string; check: string; out: string }[];
    ctaTitle: string; ctaText: string;
  };
  teachersHeading: string; teachersLead: string;
  teachers: Teacher[];
  standards: { title: string; text: string }[];
};

// Old-site copy for one group; fromCopy adds the shared parts (teachers, fee, exam rows, CTAs).
export type CourseCopy = Pick<Course, 'slug' | 'title' | 'level' | 'text' | 'facts' | 'overviewTitle' | 'overview' | 'targets' | 'modules' | 'levels' | 'examIntro' | 'benefits' | 'faqs'> & { duration: string; issuer: string };
export type GroupCopy = Pick<Group, 'why' | 'whyTitle' | 'whyText' | 'coursesTitle' | 'steps' | 'stepsTitle' | 'stepsText' | 'certsHeading' | 'certsText' | 'certs'> & {
  courses: CourseCopy[];
  roadmap: Pick<Group['roadmap'], 'text' | 'eyebrow' | 'heading' | 'lead' | 'stages' | 'rows'>;
  standardsCert: string;
};

export const WHY_ICONS = [
  'M12 3a5 5 0 1 0 0 10a5 5 0 0 0 0-10z M9 12.5L8 21l4-2l4 2l-1-8.5',
  'M5 21V4 M5 4h11l-2 4l2 4H5',
  'M3 5h18v11H3z M8 20h8 M12 16v4',
  'M5 12l5 5l9-10',
];
export const STANDARD_ICONS = [
  WHY_ICONS[0],
  WHY_ICONS[2],
  'M12 3l8 3v6c0 4.5-3.2 8-8 9c-4.8-1-8-4.5-8-9V6z M9 12l2 2l4-4',
];

// ERG's teaching team from the old site (src/mocks/constants.ts and the teacher photo cards); every programme shows the same team.
const TEACHERS: Teacher[] = [
  { name: 'Thầy Ngô Xuân Trúc', years: '5+ năm', role: 'Kỹ sư CNTT', certs: ['IC3 GS6', 'MOS', 'CNTT cơ bản'], quote: 'Mỗi một học sinh đều là một câu chuyện riêng, vai trò của tôi là người lắng nghe, đồng hành cùng các em.', photo: truc },
  { name: 'Thầy Trần Tướng Tuấn', years: '8+ năm', role: 'Kỹ sư CNTT', certs: ['Lập trình', 'IC3 Spark', 'MOS Expert'], quote: 'Công nghệ chỉ là một công cụ. Nhiệm vụ của chúng tôi là giúp các em làm chủ những công cụ đó trong tương lai.', photo: tuan },
  { name: 'Thầy Trần Thanh Nhã', years: '6+ năm', role: 'Kỹ sư CNTT', certs: ['Scratch', 'IC3 Spark', 'Tin học cơ bản'], quote: 'Công nghệ không chỉ hiện diện trong lớp học, mà còn trở thành một phần trong tư duy và hành động.', photo: nha },
];
const TEACHERS_LEAD = 'Đội ngũ kỹ sư CNTT nhiều năm giảng dạy IC3, MOS, tin học cơ bản và lập trình cho học sinh, đồng hành cùng học viên từ buổi học đầu tiên đến khi hoàn thành chứng chỉ.';
// No fee or exam schedule is published; send visitors to the hotline instead of a bracket.
const FEE = `Liên hệ ${CONTACT.hotline}`;
const EXAM_ROWS = (issuer: string) => [{ label: 'Đơn vị cấp chứng chỉ', value: issuer }, { label: 'Lệ phí thi', value: /Certiport|Microsoft/.test(issuer) ? 'Theo biểu phí của IIG Việt Nam' : `Liên hệ ${CONTACT.hotline}` }, { label: 'Lịch thi gần nhất', value: `Liên hệ ${CONTACT.hotline}` }];
const standards = (third: string) => [
  { title: 'Giảng viên chuyên gia', text: 'Đội ngũ giảng viên giàu kinh nghiệm thực chiến, có chứng chỉ sư phạm quốc tế và tận tâm với học viên.' },
  { title: 'Thực hành chuyên sâu', text: 'Thời lượng thực hành chiếm 70%, học trên dự án thực tế giúp học viên thành thạo kỹ năng ngay tại lớp.' },
  { title: 'Chứng chỉ uy tín', text: third },
];
const faqs = (first: { q: string; a: string }) => [
  first,
  { q: '[CÂU HỎI THƯỜNG GẶP 2]', a: '[CÂU TRẢ LỜI – ERG CUNG CẤP]' },
  { q: '[CÂU HỎI THƯỜNG GẶP 3]', a: '[CÂU TRẢ LỜI – ERG CUNG CẤP]' },
];

function placeholderCourse(p: Program, slug: string, over: Partial<Course> = {}): Course {
  return {
    slug, title: '[Tên khóa học]', level: '[Đối tượng]', text: '[Mô tả ngắn khóa học]', facts: '[Thông tin nhanh]', photo: 'Ảnh: lớp học', tag: p.title, topic: 'all',
    heroFacts: [{ label: 'Đối tượng', value: '[ĐỐI TƯỢNG]' }, { label: 'Cấp độ', value: '[CẤP ĐỘ]' }, { label: 'Thời lượng', value: '[THỜI LƯỢNG]' }, { label: 'Học phí', value: FEE }],
    overviewTitle: '[Tiêu đề tổng quan khóa học]', overview: '[Mô tả tổng quan khóa học]',
    targets: ['[ĐỐI TƯỢNG HỌC VIÊN 1]', '[ĐỐI TƯỢNG HỌC VIÊN 2]', '[ĐỐI TƯỢNG HỌC VIÊN 3]'],
    modules: [1, 2, 3].map((i) => ({ title: `[Mô-đun ${i}]`, text: '[Mô tả mô-đun]' })),
    levels: [1, 2, 3].map((i) => ({ title: `[Cấp độ ${i}]`, text: '[Mô tả cấp độ]' })),
    examIntro: '[Thông tin kỳ thi và chứng chỉ – ERG cung cấp]', benefits: ['[Quyền lợi 1]', '[Quyền lợi 2]', '[Quyền lợi 3]'],
    examRows: EXAM_ROWS('[ĐƠN VỊ CẤP]'),
    faqs: faqs({ q: '[CÂU HỎI THƯỜNG GẶP 1]', a: '[CÂU TRẢ LỜI – ERG CUNG CẤP]' }),
    ...over,
  };
}

function placeholderGroup(p: Program): Group {
  const stages: Stage[] = [1, 2, 3, 4].map((i) => ({ month: '[THỜI GIAN]', title: `[Giai đoạn ${i}]`, text: '[Mô tả giai đoạn]', chips: ['[Nội dung]'] }));
  return {
    topic: 'all',
    why: WHY_ICONS.map((_, i) => ({ title: `[Lý do ${i + 1}]`, text: '[Mô tả lý do]' })),
    whyEyebrow: 'Vì sao chọn chương trình', whyTitle: '[Tiêu đề điểm nổi bật]', whyText: p.text,
    coursesTitle: '[Tiêu đề nhóm khóa học]',
    courses: [placeholderCourse(p, 'khoa-hoc-1', { text: p.short })],
    steps: stages.map(({ month, title, text }) => ({ month, title, text })),
    stepsTitle: '[Tiêu đề lộ trình]', stepsText: '[Mô tả lộ trình]',
    certsTitle: 'Chứng chỉ và kỳ thi', certsHeading: '[Tiêu đề chứng chỉ]', certsText: '[Mô tả chứng chỉ và kỳ thi – ERG cung cấp]',
    certs: [1, 2, 3].map((i) => ({ title: `[Chứng chỉ ${i}]`, text: '[Mô tả chứng chỉ]' })),
    ctaTitle: 'Kiểm tra năng lực đầu vào miễn phí', ctaText: 'ERG tư vấn lộ trình cá nhân hóa theo độ tuổi, nền tảng và mục tiêu chứng chỉ của bạn.',
    roadmap: {
      title: `Lộ trình đào tạo ${p.title}`, text: '[Mô tả lộ trình đào tạo]', eyebrow: '[Số mốc] trong lộ trình', heading: '[Tiêu đề lộ trình]', lead: '[Mô tả mục tiêu từng giai đoạn]', stages,
      rows: [1, 2, 3, 4].map((i) => ({ stage: `[Giai đoạn ${i}]`, time: '[THỜI GIAN]', focus: '[TRỌNG TÂM]', check: '[ĐÁNH GIÁ]', out: '[KẾT QUẢ ĐẦU RA]' })),
      ctaTitle: 'Nhận lộ trình phù hợp với con bạn', ctaText: 'ERG kiểm tra năng lực đầu vào miễn phí và tư vấn lộ trình cá nhân hóa theo độ tuổi và mục tiêu chứng chỉ.',
    },
    teachersHeading: `Giáo viên ${p.title}`, teachersLead: TEACHERS_LEAD,
    teachers: TEACHERS,
    standards: standards('[Mô tả chứng chỉ – ERG cung cấp]'),
  };
}

function fromCopy(p: Program, c: GroupCopy): Group {
  const base = placeholderGroup(p);
  return {
    ...base, ...c,
    courses: c.courses.map(({ duration, issuer, ...k }) => ({
      ...k, photo: `Ảnh: lớp học ${k.title}`, tag: p.title, topic: 'all',
      heroFacts: [{ label: 'Đối tượng', value: k.level }, { label: 'Cấp độ', value: k.facts }, { label: 'Thời lượng', value: duration }, { label: 'Học phí', value: FEE }],
      examRows: EXAM_ROWS(issuer),
    })),
    roadmap: { ...base.roadmap, ...c.roadmap },
    standards: standards(c.standardsCert),
  };
}
const COPY = import.meta.glob<GroupCopy>('./groups/*.ts', { eager: true, import: 'default' });

const quocte: Group = (() => {
  const p = PROGRAMS[0];
  // IC3 copy from the old IC3GS6CourseContent and IC3SparkCourseContent components.
  const ic3 = (slug: string, title: string, level: string, text: string, facts: string, photo: string, over: Partial<Course>) =>
    placeholderCourse(p, slug, {
      title, level, text, facts, photo, tag: 'Tin học quốc tế', topic: 'quocte',
      heroFacts: [{ label: 'Đối tượng', value: level }, { label: 'Cấp độ', value: facts }, { label: 'Thời lượng', value: 'Luyện thi cấp tốc: 10 tuần / 30 buổi' }, { label: 'Học phí', value: FEE }],
      overviewTitle: title, examRows: EXAM_ROWS('Certiport (Hoa Kỳ)'),
      examIntro: 'Chứng chỉ do Certiport (Hoa Kỳ) cấp. Lịch thi, lệ phí thi và hình thức thi do ERG thông báo theo từng đợt.',
      ...over,
    });
  const mos: Course = {
    slug: 'mos', title: 'Microsoft Office Specialist (MOS)', level: 'THPT & Đại học',
    text: 'Chứng chỉ tin học văn phòng quốc tế do Microsoft cấp, có giá trị sử dụng trên toàn cầu.',
    facts: 'Word · Excel · PowerPoint · Outlook · Access', photo: 'Ảnh: lớp học MOS', tag: 'Tin học văn phòng', topic: 'mos',
    heroFacts: [{ label: 'Đối tượng', value: 'THPT & Đại học' }, { label: 'Cấp độ', value: 'Specialist · Expert · Master' }, { label: 'Thời lượng', value: 'Luyện thi cấp tốc: 10 tuần / 30 buổi' }, { label: 'Học phí', value: FEE }],
    overviewTitle: 'Làm chủ bộ công cụ văn phòng của Microsoft',
    overview: 'MOS xác nhận kỹ năng sử dụng thành thạo từng ứng dụng văn phòng. Học viên học theo từng mô-đun, luyện thi trên phần mềm giả lập và thi chứng chỉ ngay tại ERG.',
    targets: ['Học sinh THPT và sinh viên cần chứng chỉ tin học văn phòng quốc tế.', 'Sinh viên cần đáp ứng chuẩn đầu ra tin học của nhà trường.', 'Người đi làm muốn ứng dụng Word, Excel, PowerPoint hiệu quả hơn trong công việc.'],
    modules: [
      { title: 'MOS Word', text: 'Soạn thảo, định dạng và xử lý văn bản chuyên nghiệp.' },
      { title: 'MOS Excel', text: 'Tính toán, phân tích và trình bày dữ liệu hiệu quả.' },
      { title: 'MOS PowerPoint', text: 'Thiết kế bài trình chiếu ấn tượng và trực quan.' },
      { title: 'MOS Outlook', text: 'Quản lý email, lịch biểu và thông tin cá nhân.' },
      { title: 'MOS Access', text: 'Hệ quản trị cơ sở dữ liệu, xây dựng và quản lý dữ liệu chuyên nghiệp.' },
    ],
    levels: [
      { title: 'MOS Specialist', text: 'Chứng chỉ cơ bản cho từng ứng dụng. Xác nhận kỹ năng sử dụng thành thạo.' },
      { title: 'MOS Expert', text: 'Cấp độ nâng cao dành cho Word và Excel, cho các tác vụ chuyên sâu.' },
      { title: 'MOS Master', text: 'Chứng chỉ cao nhất, dành cho người hoàn thành đủ 4 bài thi theo yêu cầu.' },
    ],
    examIntro: 'Chứng chỉ MOS có ba cấp độ. Lịch thi, lệ phí thi và hình thức thi do ERG thông báo theo từng đợt.',
    benefits: ['Ưu tiên xét tuyển Đại học', 'Chuẩn đầu ra sinh viên', 'Ứng dụng thực tế trong công việc'],
    examRows: EXAM_ROWS('Microsoft (qua Certiport)'),
    faqs: [
      { q: 'MOS Master cần những điều kiện gì?', a: 'MOS Master là chứng chỉ cao nhất, dành cho người hoàn thành đủ 4 bài thi theo yêu cầu.' },
      { q: 'MOS có những cấp độ nào?', a: 'Ba cấp độ: Specialist cho từng ứng dụng, Expert nâng cao cho Word và Excel, và Master.' },
    ],
  };
  return {
    topic: 'quocte',
    why: [
      { title: 'Chuẩn quốc tế do Certiport cấp', text: 'Chứng chỉ được công nhận toàn cầu, là thước đo năng lực công nghệ rõ ràng cho học sinh và người đi làm.' },
      { title: 'Lộ trình theo năm học', text: 'Chương trình học kỳ 1, học kỳ 2 theo khung chuẩn của bộ môn Tin học quốc tế, có mốc đánh giá rõ ràng.' },
      { title: 'Làm quen phần mềm thi Gmetrix', text: 'Học sinh thao tác trên phần mềm giả lập thi để chuẩn bị tâm lý vững vàng trước kỳ thi thật.' },
      { title: 'Kiểm tra đầu vào miễn phí', text: 'Kiểm tra năng lực đầu vào miễn phí và tư vấn lộ trình cá nhân hóa trước khi đăng ký.' },
    ],
    whyEyebrow: 'Vì sao chọn chương trình', whyTitle: 'Chứng chỉ chuẩn Certiport, lộ trình theo năm học',
    whyText: 'Học viên được dẫn dắt từng bước: học chương trình, làm quen phần mềm thi, đánh giá năng lực hai lần rồi luyện thi nước rút trước kỳ thi chứng chỉ.',
    coursesTitle: 'Ba chứng chỉ, ba độ tuổi',
    courses: [
      mos,
      ic3('ic3-gs6', 'IC3 GS6', 'THCS', 'Chuẩn hóa năng lực công nghệ thông tin theo tiêu chuẩn toàn cầu mới nhất do Certiport (Hoa Kỳ) cấp.', '3 cấp độ · 7 chuyên đề trọng tâm', 'Ảnh: lớp học IC3 GS6', {
        overview: 'Chương trình đào tạo chuẩn quốc tế, trang bị kiến thức và kỹ năng sử dụng máy tính, Internet và phần mềm văn phòng cơ bản. Đây là chuẩn đánh giá được công nhận toàn cầu và là thước đo năng lực công nghệ.',
        targets: ['Học sinh THCS, THPT cần nền tảng tin học chuẩn quốc tế.', 'Sinh viên cần chứng chỉ năng lực số cho học tập và hồ sơ nghề nghiệp.', 'Người đi làm muốn chuẩn hóa kỹ năng công nghệ căn bản.'],
        modules: ['Công nghệ thông tin cơ bản', 'Công dân trong kỷ nguyên số', 'Quản lý và xử lý thông tin', 'Tư duy sáng tạo & tạo nội dung số', 'Giao tiếp và truyền thông số', 'Làm việc trực tuyến và cộng tác', 'An toàn và bảo mật thông tin'].map((title, i) => ({ title, text: `Chuyên đề ${i + 1} trong 7 chuyên đề trọng tâm của IC3 GS6.` })),
        levels: [
          { title: 'Level 1 – Nhập môn', text: 'Nắm vững các khái niệm cơ bản và yếu tố nền tảng về CNTT.' },
          { title: 'Level 2 – Thực hành', text: 'Rèn luyện kỹ năng ứng dụng công nghệ vào thực tế và làm chủ các công cụ số thiết yếu.' },
          { title: 'Level 3 – Nâng cao', text: 'Phát triển tư duy số chuyên sâu và năng lực vận hành công nghệ ở trình độ cao.' },
        ],
        benefits: ['Sử dụng máy tính và Internet an toàn, hiệu quả', 'Hiểu nền tảng phần cứng, phần mềm, dữ liệu và môi trường trực tuyến', 'Sẵn sàng thi chứng chỉ IC3 GS6 quốc tế'],
        faqs: [
          { q: 'IC3 GS6 gồm mấy cấp độ?', a: 'Ba cấp độ: Level 1 nhập môn, Level 2 thực hành và Level 3 nâng cao.' },
          { q: 'Chứng chỉ IC3 GS6 do ai cấp?', a: 'Chứng chỉ do Certiport (Hoa Kỳ) cấp, theo chuẩn năng lực số toàn cầu.' },
        ],
      }),
      ic3('ic3-spark-gs6', 'IC3 Spark GS6', 'Tiểu học', 'Chứng chỉ tin học quốc tế khởi đầu cho trẻ em, xây nền tảng công nghệ đúng đắn và an toàn từ bậc Tiểu học.', '6 – 11 tuổi · Offline / Online', 'Ảnh: lớp học IC3 Spark', {
        overview: 'Chứng chỉ tin học quốc tế khởi đầu cho trẻ em, xây dựng nền tảng công nghệ đúng đắn và an toàn ngay từ bậc Tiểu học. Học sinh học máy tính từ những bước đầu tiên đến ứng xử có trách nhiệm trong môi trường số.',
        targets: ['Học sinh Tiểu học từ 6 đến 11 tuổi.', 'Trẻ mới làm quen máy tính, cần nền tảng đúng đắn và an toàn.'],
        modules: [
          { title: 'Các khái niệm cơ bản', text: 'Phần cứng, phần mềm, hệ điều hành; các thao tác chuột, bàn phím cơ bản.' },
          { title: 'Ứng dụng chủ chốt', text: 'Soạn thảo văn bản, bảng tính đơn giản; tạo bài trình chiếu đa phương tiện.' },
          { title: 'Cuộc sống trực tuyến', text: 'Sử dụng email, trình duyệt web an toàn; quy tắc ứng xử và bảo vệ danh tính số.' },
        ],
        levels: [
          { title: 'Level 1 – Các khái niệm cơ bản', text: 'Học máy tính từ những bước đầu tiên.' },
          { title: 'Level 2 – Ứng dụng chủ chốt', text: 'Nâng cao nhận thức và kỹ năng thực hành.' },
          { title: 'Level 3 – Cuộc sống trực tuyến', text: 'Hiểu rõ trách nhiệm và đạo đức trong môi trường số.' },
        ],
        benefits: ['Tư duy logic và giải quyết vấn đề', 'Kỹ năng gõ phím 10 ngón chuẩn xác', 'Tự tin sử dụng Office để làm bài tập', 'Nhận biết và phòng tránh nguy hiểm trên mạng', 'Bước đệm vững chắc để học lập trình sau này'],
        faqs: [
          { q: 'IC3 Spark dành cho độ tuổi nào?', a: 'Học sinh Tiểu học từ 6 đến 11 tuổi, học offline hoặc online.' },
          { q: 'Trước khi học có kiểm tra đầu vào không?', a: 'Có. ERG kiểm tra năng lực đầu vào miễn phí và tư vấn lộ trình cá nhân hóa.' },
        ],
      }),
    ],
    steps: [
      { month: 'Tháng 9 – 10', title: 'Khởi động năm học', text: 'Bắt đầu giảng dạy nội dung chương trình học kỳ 1 theo khung chuẩn.' },
      { month: 'Tháng 11 – 12', title: 'Làm quen công cụ thi và đánh giá lần 1', text: 'Làm quen Gmetrix, ôn luyện đề chuẩn và phân loại năng lực.' },
      { month: 'Tháng 1 – đầu tháng 3', title: 'Chương trình học kỳ 2 và đánh giá lần 2', text: 'Tiếp tục chương trình, tổng kiểm tra kiến thức toàn diện.' },
      { month: 'Tháng 3 – 5', title: 'Luyện thi nước rút và thi chứng chỉ', text: 'Phân loại, tổng ôn, thi thử vào tháng 4 và thi chứng chỉ vào tháng 5.' },
    ],
    stepsTitle: 'Từ khởi động năm học đến kỳ thi tháng 5', stepsText: 'Bốn giai đoạn chính trong một năm học. Xem chi tiết từng mốc ở trang lộ trình.',
    certsTitle: 'Chứng chỉ và kỳ thi', certsHeading: 'Thi chứng chỉ quốc tế ngay tại ERG',
    certsText: 'Học viên luyện thi trên phần mềm giả lập Gmetrix, được kiểm tra năng lực định kỳ và thi chứng chỉ vào tháng 5. Chứng chỉ do Microsoft và Certiport (Hoa Kỳ) cấp, có giá trị toàn cầu.',
    certs: [
      { title: 'MOS Specialist · Expert · Master', text: 'Ba cấp độ, từ chứng chỉ cơ bản từng ứng dụng đến Master khi hoàn thành đủ 4 bài thi.' },
      { title: 'IC3 GS6 – Level 1, 2, 3', text: 'Bảy chuyên đề năng lực số, do Certiport (Hoa Kỳ) cấp, giá trị vĩnh viễn trên toàn cầu.' },
      { title: 'IC3 Spark GS6 – Level 1, 2, 3', text: 'Khái niệm cơ bản, ứng dụng chủ chốt và cuộc sống trực tuyến dành cho học sinh Tiểu học.' },
    ],
    ctaTitle: 'Kiểm tra năng lực đầu vào miễn phí', ctaText: 'ERG tư vấn lộ trình cá nhân hóa theo độ tuổi, nền tảng và mục tiêu chứng chỉ của bạn.',
    roadmap: {
      title: 'Lộ trình đào tạo Tin học Quốc tế theo năm học',
      text: 'Học chương trình học kỳ 1 và học kỳ 2, làm quen phần mềm thi Gmetrix, đánh giá hai lần, luyện thi nước rút và thi chứng chỉ vào tháng 5.',
      eyebrow: 'Chín mốc trong một năm học', heading: 'Từ tháng 9 đến kỳ thi tháng 5',
      lead: 'Mỗi giai đoạn có mục tiêu và đầu ra riêng, giúp học sinh và phụ huynh theo dõi được tiến độ chuẩn bị cho kỳ thi chứng chỉ.',
      stages: [
        { month: 'Tháng 9 – 10', title: 'Khởi động năm học', text: 'Bắt đầu giảng dạy nội dung chương trình học kỳ 1 theo khung chương trình chuẩn của bộ môn Tin học quốc tế.', chips: ['Chương trình học kỳ 1', 'Khung chuẩn'] },
        { month: 'Tháng 11', title: 'Làm quen công cụ thi', text: 'Học sinh làm quen, nắm rõ thao tác phần mềm giả lập thi Gmetrix để chuẩn bị tâm lý vững vàng.', chips: ['Gmetrix', 'Tâm lý thi'] },
        { month: 'Tháng 12', title: 'Đánh giá lần 1', text: 'Ôn luyện đề chuẩn. Kiểm tra đánh giá năng lực, phân loại học sinh để có phương án bồi dưỡng phù hợp.', chips: ['Đề chuẩn', 'Phân loại học sinh'] },
        { month: 'Tháng 1 – 2', title: 'Chương trình học kỳ 2', text: 'Tiếp tục giảng dạy nội dung chương trình học kỳ 2 theo khung chương trình chuẩn của bộ môn Tin học quốc tế.', chips: ['Chương trình học kỳ 2'] },
        { month: 'Đầu tháng 3', title: 'Đánh giá lần 2', text: 'Tổng kiểm tra kiến thức toàn diện. Phân loại học sinh lần cuối trước khi bước vào giai đoạn luyện thi nước rút.', chips: ['Tổng kiểm tra', 'Phân loại lần cuối'] },
        { month: 'Giữa tháng 3', title: 'Phân loại', text: 'Bước đầu của giai đoạn nước rút: xếp nhóm học sinh theo năng lực để ôn luyện đúng trọng tâm.', chips: ['Nước rút', 'Theo năng lực'] },
        { month: 'Cuối tháng 3', title: 'Tổng ôn', text: 'Hệ thống lại toàn bộ kiến thức và kỹ năng cần thiết cho bài thi chứng chỉ.', chips: ['Nước rút', 'Hệ thống kiến thức'] },
        { month: 'Tháng 4', title: 'Thi thử', text: 'Thi thử trên môi trường giả lập để làm quen áp lực phòng thi trước kỳ thi chính thức.', chips: ['Nước rút', 'Môi trường giả lập'] },
        { month: 'Tháng 5', title: 'Thi chứng chỉ', text: 'Học sinh dự thi chứng chỉ quốc tế MOS, IC3 GS6 hoặc IC3 Spark GS6 theo chuẩn Certiport.', chips: ['MOS', 'IC3 GS6', 'IC3 Spark GS6'] },
      ],
      rows: [
        { stage: 'Học kỳ 1', time: 'Tháng 9 – 12', focus: 'Chương trình học kỳ 1, làm quen Gmetrix', check: 'Đánh giá lần 1 (tháng 12)', out: 'Nền tảng kiến thức và phân loại học sinh' },
        { stage: 'Học kỳ 2', time: 'Tháng 1 – đầu tháng 3', focus: 'Chương trình học kỳ 2', check: 'Đánh giá lần 2 (đầu tháng 3)', out: 'Nắm chắc toàn bộ chương trình' },
        { stage: 'Luyện thi nước rút', time: 'Giữa tháng 3 – tháng 4', focus: 'Phân loại, tổng ôn, thi thử', check: 'Thi thử (tháng 4)', out: 'Sẵn sàng cho kỳ thi chứng chỉ' },
        { stage: 'Thi chứng chỉ', time: 'Tháng 5', focus: 'Dự thi MOS, IC3 GS6 hoặc IC3 Spark GS6', check: 'Kỳ thi chính thức', out: 'Chứng chỉ quốc tế do Microsoft hoặc Certiport cấp' },
      ],
      ctaTitle: 'Nhận lộ trình phù hợp với con bạn', ctaText: 'ERG kiểm tra năng lực đầu vào miễn phí và tư vấn lộ trình cá nhân hóa theo độ tuổi và mục tiêu chứng chỉ.',
    },
    teachersHeading: 'Giáo viên luyện thi IC3 GS6, IC3 Spark và MOS',
    teachersLead: 'Gặp gỡ đội ngũ giáo viên ERG phụ trách luyện thi IC3 GS6, IC3 Spark và MOS, đồng hành cùng học viên từ làm quen công cụ thi đến khi hoàn thành chứng chỉ quốc tế.',
    teachers: TEACHERS,
    standards: standards('Hỗ trợ thi và cấp các chứng chỉ Quốc tế (MOS, IC3) và Quốc gia, có giá trị trọn đời trên toàn cầu.'),
  };
})();

export const GROUPS: Record<string, Group> = Object.fromEntries(
  PROGRAMS.map((p) => [p.slug, p.slug === 'tin-hoc-quoc-te' ? quocte : COPY[`./groups/${p.slug}.ts`] ? fromCopy(p, COPY[`./groups/${p.slug}.ts`]) : placeholderGroup(p)]),
);
export const programOf = (slug: string) => PROGRAMS.find((p) => p.slug === slug)!;
