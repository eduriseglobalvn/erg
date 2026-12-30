// Old-site copy for Kỹ năng Công dân số (src/app/@congdanso and src/components/congdanso at a6d9aab).
import type { GroupCopy } from '@/data/programs';

const DURATION = 'Liên hệ để nhận lịch lớp gần nhất';
const ISSUER = 'Trung tâm tin học ERG';

export default {
  why: [
    { title: 'Giáo dục toàn diện thế hệ Alpha', text: 'Chương trình trang bị cho học sinh tư duy sử dụng Internet an toàn, hiệu quả và có trách nhiệm trong kỷ nguyên kết nối toàn cầu.' },
    { title: 'Nội dung từ chuyên gia giáo dục', text: 'Chương trình đào tạo được biên soạn bởi đội ngũ chuyên gia giáo dục Common Sense Educator.' },
    { title: 'Ba nhóm năng lực cốt lõi', text: 'Học sinh phát triển hiểu biết, kỹ năng số và năng lực như tư duy sáng tạo, tư duy phản biện, giao tiếp và hợp tác nhóm.' },
    { title: 'Phù hợp từng cấp học', text: 'Có ba khóa cho Tiểu học (lớp 1 – 5), THCS (lớp 6 – 9) và THPT (lớp 10 – 12), với nội dung gắn với độ tuổi.' },
  ],
  whyTitle: 'Trang bị vắc-xin số cho học sinh',
  whyText: 'Học sinh được học cách tự bảo vệ dữ liệu cá nhân, ứng xử văn minh trên mạng, đánh giá thông tin và cân bằng giữa đời sống thực với thế giới ảo.',
  coursesTitle: 'Ba khóa theo cấp học',
  courses: [
    {
      slug: 'kdc-tieu-hoc', title: 'Kỹ năng Công dân số Tiểu học', level: 'Lớp 1 – 5',
      text: 'Khởi động hành trình số với sự tò mò và an toàn.',
      facts: 'Lớp 1 – 5',
      overviewTitle: 'Khởi động hành trình số với sự tò mò và an toàn',
      overview: 'Khóa dành cho học sinh Tiểu học, giúp các em bước đầu làm quen với thế giới số một cách an toàn và biết cân bằng thời gian sử dụng thiết bị.',
      targets: ['Học sinh Tiểu học từ lớp 1 đến lớp 5.', 'Phụ huynh muốn con làm quen với công nghệ một cách an toàn.'],
      modules: [
        { title: 'Hoạt động hướng nghiệp', text: 'Làm quen với định hướng nghề nghiệp trong thế giới số.' },
        { title: 'Khởi nghiệp và đổi mới sáng tạo', text: 'Khơi gợi tinh thần sáng tạo và đổi mới.' },
        { title: 'Cân bằng thời gian sử dụng thiết bị', text: 'Học cách phân bổ thời gian dùng thiết bị công nghệ hợp lý.' },
      ],
      levels: [{ title: 'Tiểu học', text: 'Dành cho học sinh lớp 1 – 5, khởi đầu hành trình công dân số.' }],
      examIntro: 'Khóa học thuộc chương trình Kỹ năng Công dân số của ERG. Thông tin về đánh giá và chứng nhận hoàn thành do ERG thông báo theo từng lớp.',
      benefits: ['Làm quen công nghệ an toàn', 'Biết cân bằng thời gian dùng thiết bị', 'Nền tảng cho các cấp học tiếp theo'],
      faqs: [
        { q: 'Khóa Tiểu học dành cho học sinh lớp mấy?', a: 'Khóa dành cho học sinh từ lớp 1 đến lớp 5.' },
        { q: 'Khóa học gồm những nội dung nào?', a: 'Gồm hoạt động hướng nghiệp, khởi nghiệp và đổi mới sáng tạo, cân bằng thời gian sử dụng thiết bị.' },
      ],
      duration: DURATION, issuer: ISSUER,
    },
    {
      slug: 'kdc-thcs', title: 'Kỹ năng Công dân số THCS', level: 'Lớp 6 – 9',
      text: 'Phát triển tư duy phản biện và trách nhiệm xã hội.',
      facts: 'Lớp 6 – 9',
      overviewTitle: 'Phát triển tư duy phản biện và trách nhiệm xã hội',
      overview: 'Khóa dành cho học sinh THCS, tập trung nhận diện tin giả, phòng chống bắt nạt mạng, bản quyền và đạo đức số.',
      targets: ['Học sinh THCS từ lớp 6 đến lớp 9.', 'Phụ huynh muốn con ứng xử văn minh và an toàn trên mạng.'],
      modules: [
        { title: 'Nhận diện tin giả (Fake News)', text: 'Phân biệt tin thật và tin giả, đánh giá nguồn tin đáng tin cậy.' },
        { title: 'Phòng chống bắt nạt mạng', text: 'Nhận biết và ứng phó với bắt nạt trên môi trường mạng.' },
        { title: 'Bản quyền và đạo đức số', text: 'Hiểu về bản quyền số, đạo văn và trách nhiệm khi dùng thông tin.' },
      ],
      levels: [{ title: 'THCS', text: 'Dành cho học sinh lớp 6 – 9, phát triển tư duy phản biện.' }],
      examIntro: 'Khóa học thuộc chương trình Kỹ năng Công dân số của ERG. Thông tin về đánh giá và chứng nhận hoàn thành do ERG thông báo theo từng lớp.',
      benefits: ['Nhận diện được tin giả', 'Biết ứng phó với bắt nạt mạng', 'Hiểu bản quyền và đạo đức số'],
      faqs: [
        { q: 'Khóa THCS dành cho học sinh lớp mấy?', a: 'Khóa dành cho học sinh từ lớp 6 đến lớp 9.' },
        { q: 'Học sinh được học những gì?', a: 'Gồm nhận diện tin giả, phòng chống bắt nạt mạng, bản quyền và đạo đức số.' },
      ],
      duration: DURATION, issuer: ISSUER,
    },
    {
      slug: 'kdc-thpt', title: 'Kỹ năng Công dân số THPT', level: 'Lớp 10 – 12',
      text: 'Làm chủ công nghệ, định hướng nghề nghiệp tương lai.',
      facts: 'Lớp 10 – 12',
      overviewTitle: 'Làm chủ công nghệ, định hướng nghề nghiệp tương lai',
      overview: 'Khóa dành cho học sinh THPT, giúp xây dựng thương hiệu cá nhân số, hiểu dấu chân số trong tuyển dụng và tham gia cộng đồng số toàn cầu.',
      targets: ['Học sinh THPT từ lớp 10 đến lớp 12.', 'Học sinh muốn định hướng nghề nghiệp trong thế giới số.'],
      modules: [
        { title: 'Xây dựng thương hiệu cá nhân số', text: 'Xây dựng hình ảnh cá nhân tích cực trên môi trường số.' },
        { title: 'Dấu chân số và tuyển dụng', text: 'Hiểu dấu chân số và ảnh hưởng của nó khi tuyển dụng.' },
        { title: 'Tham gia cộng đồng số toàn cầu', text: 'Kết nối và đóng góp trong cộng đồng số toàn cầu.' },
      ],
      levels: [{ title: 'THPT', text: 'Dành cho học sinh lớp 10 – 12, làm chủ công nghệ và định hướng nghề nghiệp.' }],
      examIntro: 'Khóa học thuộc chương trình Kỹ năng Công dân số của ERG. Thông tin về đánh giá và chứng nhận hoàn thành do ERG thông báo theo từng lớp.',
      benefits: ['Có thương hiệu cá nhân số tích cực', 'Hiểu dấu chân số khi tuyển dụng', 'Tham gia cộng đồng số toàn cầu'],
      faqs: [
        { q: 'Khóa THPT dành cho học sinh lớp mấy?', a: 'Khóa dành cho học sinh từ lớp 10 đến lớp 12.' },
        { q: 'Khóa THPT học những nội dung nào?', a: 'Gồm xây dựng thương hiệu cá nhân số, dấu chân số và tuyển dụng, tham gia cộng đồng số toàn cầu.' },
      ],
      duration: DURATION, issuer: ISSUER,
    },
  ],
  steps: [
    { month: 'Giai đoạn 1', title: 'Phòng vệ số', text: 'Nhận diện rủi ro, bảo mật tài khoản và giữ an toàn cho dữ liệu cá nhân.' },
    { month: 'Giai đoạn 2', title: 'Văn hóa số', text: 'Tương tác văn minh, tôn trọng cộng đồng và xây dựng hình ảnh tích cực.' },
    { month: 'Giai đoạn 3', title: 'Tư duy số', text: 'Đánh giá nguồn tin, phân biệt tin giả và tư duy phản biện sắc bén.' },
    { month: 'Mục tiêu', title: 'Công dân số toàn cầu', text: 'Sống cân bằng, tuân thủ pháp luật và lan tỏa giá trị tốt đẹp.' },
  ],
  stepsTitle: 'Hành trình trưởng thành số', stepsText: 'Bốn bước từ nhận thức an toàn đến hành động trách nhiệm. Xem chi tiết từng bước ở trang lộ trình.',
  certsHeading: 'Đạt chuẩn Công dân số toàn cầu',
  certsText: 'Hoàn thành lộ trình bốn giai đoạn, học sinh hướng tới chuẩn công dân số toàn cầu: biết tự bảo vệ, ứng xử văn minh, tư duy phản biện và sống cân bằng.',
  certs: [
    { title: 'Đạt chuẩn Công dân số toàn cầu', text: 'Đích đến của giai đoạn cuối trong lộ trình: công dân số có trách nhiệm, biết cân bằng giữa đời sống thực và ảo.' },
    { title: 'Ba nhóm năng lực', text: 'Hiểu biết, kỹ năng số và năng lực như tư duy sáng tạo, tư duy phản biện, giao tiếp và hợp tác nhóm.' },
  ],
  roadmap: {
    text: 'Lộ trình Công dân số gồm bốn bước: an toàn và bảo mật số, văn hóa giao tiếp số, năng lực thông tin và tư duy phản biện, trách nhiệm và sống cân bằng.',
    eyebrow: 'Bốn bước làm chủ kỷ nguyên số', heading: 'Từ nhận thức an toàn đến hành động trách nhiệm',
    lead: 'Bốn bước toàn diện giúp học sinh làm chủ cuộc sống trong kỷ nguyên số.',
    stages: [
      { month: 'Giai đoạn 1', title: 'An toàn và bảo mật số', text: 'Xây dựng lá chắn đầu tiên. Học viên nhận thức được các rủi ro và biết cách tự bảo vệ mình cũng như dữ liệu cá nhân.', chips: ['Dấu chân số', 'Mật khẩu mạnh và 2FA', 'Phishing và malware'] },
      { month: 'Giai đoạn 2', title: 'Văn hóa và giao tiếp số', text: 'Học cách tương tác văn minh. Xây dựng hình ảnh cá nhân tích cực, tôn trọng sự khác biệt và thấu cảm.', chips: ['Netiquette', 'Phòng chống bắt nạt mạng', 'Email và mạng xã hội'] },
      { month: 'Giai đoạn 3', title: 'Năng lực thông tin và phản biện', text: 'Phát triển tư duy sắc bén để tìm kiếm, đánh giá và sử dụng thông tin một cách thông minh, có chọn lọc.', chips: ['Tin thật, tin giả', 'Nguồn tin cậy', 'Bản quyền số và đạo văn'] },
      { month: 'Giai đoạn 4', title: 'Trách nhiệm và sống cân bằng', text: 'Trở thành công dân số toàn cầu có trách nhiệm, biết cân bằng giữa cuộc sống thực và ảo.', chips: ['Sức khỏe số', 'Luật An ninh mạng', 'Lan tỏa giá trị tích cực'] },
    ],
    rows: [
      { stage: 'Giai đoạn 1: Phòng vệ', time: 'Liên hệ để nhận lịch lớp gần nhất', focus: 'An toàn và bảo mật số', check: 'Nhận diện rủi ro, bảo mật tài khoản', out: 'Biết tự bảo vệ bản thân và dữ liệu cá nhân' },
      { stage: 'Giai đoạn 2: Kết nối', time: 'Liên hệ để nhận lịch lớp gần nhất', focus: 'Văn hóa và giao tiếp số', check: 'Ứng xử văn minh trên mạng', out: 'Hình ảnh cá nhân tích cực' },
      { stage: 'Giai đoạn 3: Tư duy', time: 'Liên hệ để nhận lịch lớp gần nhất', focus: 'Năng lực thông tin và phản biện', check: 'Đánh giá nguồn tin, phân biệt tin giả', out: 'Tìm kiếm và dùng thông tin có chọn lọc' },
      { stage: 'Giai đoạn 4: Cống hiến', time: 'Liên hệ để nhận lịch lớp gần nhất', focus: 'Trách nhiệm và sống cân bằng', check: 'Tuân thủ pháp luật, cân bằng đời sống thực và ảo', out: 'Đạt chuẩn Công dân số toàn cầu' },
    ],
  },
  standardsCert: 'Chương trình hướng tới chuẩn Công dân số toàn cầu, với nội dung do đội ngũ chuyên gia giáo dục Common Sense Educator biên soạn.',
} satisfies GroupCopy;
