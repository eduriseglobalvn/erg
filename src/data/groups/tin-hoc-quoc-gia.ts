// Old-site copy for Tin học Quốc gia (src/app/@tinhocquocgia and src/components/tinhocquocgia at a6d9aab).
import type { GroupCopy } from '@/data/programs';

export default {
  why: [
    { title: 'Chứng chỉ quốc gia', text: 'Phôi bằng chuẩn của Bộ Giáo dục và Đào tạo, có giá trị vô thời hạn trên toàn quốc.' },
    { title: 'Giáo trình thực tế', text: 'Bám sát các mô-đun (IU) quy định: Word, Excel, PowerPoint và xử lý văn bản hành chính.' },
    { title: 'Chuẩn kỹ năng theo Thông tư 03', text: 'Chương trình theo chuẩn kỹ năng sử dụng CNTT của Thông tư 03/2014/TT-BTTTT, là điều kiện cần cho tốt nghiệp đại học và thi tuyển công chức, viên chức.' },
    { title: 'Hỗ trợ tận tình', text: 'Ôn tập sát đề thi, hỗ trợ học viên từ khi đăng ký đến khi nhận chứng chỉ.' },
  ],
  whyTitle: 'Chuẩn hóa kỹ năng công nghệ thông tin theo Thông tư 03',
  whyText: 'ERG đào tạo và tổ chức thi chứng chỉ Ứng dụng CNTT cơ bản và nâng cao, với lộ trình bài bản và giáo trình sát thực tế.',
  coursesTitle: 'Hai khóa: CNTT cơ bản và CNTT nâng cao',
  courses: [
    {
      slug: 'cntt-co-ban',
      title: 'Kỹ năng sử dụng CNTT cơ bản',
      level: 'Người mới bắt đầu',
      text: 'Trang bị kiến thức nền tảng về máy tính và tin học văn phòng: Windows, Word, Excel, PowerPoint theo chuẩn Thông tư 03.',
      facts: 'Windows · Word · Excel · PowerPoint (IU01 – IU06)',
      duration: '15 buổi · Tối 2 - 4 - 6',
      issuer: 'Phôi bằng chuẩn của Bộ Giáo dục và Đào tạo',
      overviewTitle: 'Nền tảng tin học văn phòng theo chuẩn kỹ năng CNTT',
      overview: 'Khóa học đi từ thao tác quản lý tập tin trên Windows đến soạn thảo văn bản, xử lý bảng tính và thiết kế trình chiếu. Nội dung giúp học viên đạt kết quả cao trong kỳ thi cấp chứng chỉ Ứng dụng CNTT quốc gia chuẩn Bộ Giáo dục và Đào tạo.',
      targets: [
        'Học viên chưa có kiến thức về tin học cơ bản (Word, Excel, PowerPoint).',
        'Học viên cần cập nhật và thực hành bài bản các kiến thức tin học văn phòng.',
        'Học viên cần chứng chỉ CNTT cơ bản phục vụ chuẩn đầu ra tốt nghiệp.',
      ],
      modules: [
        { title: 'Windows Explorer (IU01, IU02, IU06)', text: 'Phần cứng và phần mềm máy tính, quản lý tập tin và thư mục, tìm kiếm, sao chép, nén và giải nén dữ liệu, dùng Paint, Notepad, Wordpad, Calc.' },
        { title: 'MS Word cơ bản (IU03)', text: 'Tạo, lưu và định dạng văn bản, chia cột, chèn WordArt và hình ảnh, tạo bảng biểu, thiết lập Header/Footer và Watermark.' },
        { title: 'MS Excel cơ bản (IU04)', text: 'Các nhóm hàm chuỗi, ngày tháng, số, điều kiện, thống kê và dò tìm; trích lọc, sắp xếp dữ liệu và vẽ biểu đồ.' },
        { title: 'MS PowerPoint cơ bản (IU05)', text: 'Tạo và sắp xếp slide, chèn bảng, hình ảnh, biểu đồ, video, âm thanh, thiết lập hiệu ứng chuyển slide và hiệu ứng đối tượng.' },
      ],
      levels: [
        { title: 'Chứng chỉ Ứng dụng CNTT cơ bản', text: 'Thành thạo bộ ba ứng dụng văn phòng cốt lõi, đủ điều kiện chuẩn đầu ra tốt nghiệp.' },
      ],
      examIntro: 'Học viên ôn tập sát đề thi và dự kỳ thi cấp chứng chỉ Ứng dụng CNTT cơ bản theo Thông tư 03. Lịch thi do ERG thông báo theo từng đợt.',
      benefits: ['Điều kiện tốt nghiệp đại học', 'Điều kiện thi tuyển công chức, viên chức', 'Giá trị vô thời hạn trên toàn quốc'],
      faqs: [
        { q: 'Khóa CNTT cơ bản dành cho ai?', a: 'Dành cho học viên chưa có kiến thức về tin học cơ bản, hoặc cần cập nhật và thực hành bài bản tin học văn phòng.' },
        { q: 'Khóa học gồm những mô-đun nào?', a: 'Gồm Windows Explorer (IU01, IU02, IU06), MS Word (IU03), MS Excel (IU04) và MS PowerPoint (IU05).' },
      ],
    },
    {
      slug: 'cntt-nang-cao',
      title: 'Kỹ năng sử dụng CNTT nâng cao',
      level: 'Đã có nền tảng CNTT cơ bản',
      text: 'Chuyên sâu về văn phòng và xử lý dữ liệu phức tạp với Word, Excel, PowerPoint nâng cao theo chuẩn Thông tư 03.',
      facts: 'Word · Excel · PowerPoint nâng cao (IU07 – IU09)',
      duration: '10 buổi · Tối 2 - 4 - 6',
      issuer: 'Phôi bằng chuẩn của Bộ Giáo dục và Đào tạo',
      overviewTitle: 'Nâng tầm kỹ năng văn phòng chuyên nghiệp',
      overview: 'Khóa học đi sâu vào các tính năng phức tạp để xử lý dữ liệu lớn và tự động hóa công việc văn phòng. Chứng chỉ CNTT nâng cao là lợi thế trong hồ sơ tuyển dụng và thăng tiến công việc.',
      targets: [
        'Học viên đã có chứng chỉ hoặc kiến thức CNTT cơ bản.',
        'Cán bộ, sinh viên cần kỹ năng xử lý văn phòng chuyên nghiệp phục vụ công việc và học tập.',
      ],
      modules: [
        { title: 'MS Word nâng cao (IU07)', text: 'Mail Merge, Style và mục lục tự động cho báo cáo dài, Header/Footer theo chương, SmartArt, Equation, bảo mật tài liệu và in ấn.' },
        { title: 'MS Excel nâng cao (IU08)', text: 'Hàm thống kê SUMPRODUCT, COUNTIFS, SUMIFS, INDEX kết hợp MATCH, hàm cơ sở dữ liệu, PivotTable, PivotChart và công thức mảng.' },
        { title: 'MS PowerPoint nâng cao (IU09)', text: 'Slide Master, video và âm thanh, hiệu ứng Trigger, Hyperlink và tương tác giữa các slide, kiểm tra và xuất bản bài thuyết trình.' },
      ],
      levels: [
        { title: 'Chứng chỉ Ứng dụng CNTT nâng cao', text: 'Khẳng định năng lực xử lý văn phòng chuyên sâu sau kỳ thi cuối khóa.' },
      ],
      examIntro: 'Học viên tổng ôn, luyện bộ đề sát hạch thực tế, rồi thi trắc nghiệm lý thuyết và thực hành trên máy. Lịch thi do ERG thông báo theo từng đợt.',
      benefits: ['Lợi thế trong hồ sơ tuyển dụng', 'Lợi thế khi thăng tiến công việc', 'Phôi bằng chuẩn của Bộ Giáo dục và Đào tạo'],
      faqs: [
        { q: 'Cần điều kiện gì để học khóa nâng cao?', a: 'Học viên đã có chứng chỉ hoặc kiến thức CNTT cơ bản.' },
        { q: 'Kỳ thi cuối khóa gồm những phần nào?', a: 'Gồm thi trắc nghiệm lý thuyết và thực hành trên máy, sau khi học viên ôn tập bộ đề luyện thi sát hạch thực tế.' },
      ],
    },
  ],
  steps: [
    { month: 'Giai đoạn 1', title: 'Xây dựng nền tảng số', text: 'Làm quen máy tính, hệ điều hành Windows và Internet an toàn.' },
    { month: 'Giai đoạn 2', title: 'Chứng chỉ CNTT cơ bản', text: 'Thành thạo Word, Excel, PowerPoint cơ bản và nhận chứng chỉ Ứng dụng CNTT cơ bản.' },
    { month: 'Giai đoạn 3', title: 'Nâng cao kỹ năng chuyên sâu', text: 'Đi sâu vào Word, Excel, PowerPoint nâng cao (IU07 – IU09).' },
    { month: 'Giai đoạn 4', title: 'Về đích với chứng chỉ nâng cao', text: 'Tổng ôn, luyện đề sát hạch và dự kỳ thi cuối cùng.' },
  ],
  stepsTitle: 'Bốn bước từ cơ bản đến nâng cao',
  stepsText: 'Lộ trình chuẩn hóa gồm hai cột mốc chứng chỉ. Xem chi tiết từng giai đoạn ở trang lộ trình.',
  certsHeading: 'Chứng chỉ Ứng dụng CNTT cơ bản và nâng cao',
  certsText: 'ERG đào tạo và tổ chức thi chứng chỉ Ứng dụng CNTT cơ bản và nâng cao theo Thông tư 03/2014/TT-BTTTT. Chứng chỉ dùng phôi bằng chuẩn của Bộ Giáo dục và Đào tạo.',
  certs: [
    { title: 'Chứng chỉ Ứng dụng CNTT cơ bản', text: 'Dành cho học viên thành thạo Windows, Word, Excel, PowerPoint cơ bản, đáp ứng chuẩn đầu ra tốt nghiệp.' },
    { title: 'Chứng chỉ Ứng dụng CNTT nâng cao', text: 'Dành cho học viên hoàn thành các mô-đun nâng cao IU07, IU08, IU09 và vượt qua kỳ thi cuối cùng.' },
  ],
  roadmap: {
    text: 'Lộ trình bốn bước tại ERG: xây nền tảng số, chinh phục chứng chỉ CNTT cơ bản, nâng cao kỹ năng chuyên sâu và về đích với chứng chỉ nâng cao qua kỳ thi cuối cùng.',
    eyebrow: 'Lộ trình chuẩn hóa',
    heading: 'Lộ trình học tập chi tiết',
    lead: 'Hai cột mốc chứng chỉ chia lộ trình thành các giai đoạn rõ ràng, từ làm quen máy tính đến thành thạo kỹ năng văn phòng nâng cao.',
    stages: [
      { month: 'Giai đoạn khởi động', title: 'Xây dựng nền tảng số', text: 'Làm quen với môi trường máy tính, hệ điều hành Windows và Internet an toàn.', chips: ['IU01', 'IU02', 'IU06', 'Windows Explorer'] },
      { month: 'Cột mốc 1', title: 'Chinh phục chứng chỉ cơ bản', text: 'Thành thạo bộ ba ứng dụng văn phòng cốt lõi, đủ điều kiện chuẩn đầu ra tốt nghiệp và nhận Chứng chỉ Ứng dụng CNTT cơ bản.', chips: ['IU03 Word', 'IU04 Excel', 'IU05 PowerPoint'] },
      { month: 'Giai đoạn tăng tốc', title: 'Nâng cao kỹ năng chuyên sâu', text: 'Đi sâu vào các tính năng phức tạp để xử lý dữ liệu lớn và tự động hóa công việc văn phòng.', chips: ['IU07 Word nâng cao', 'IU08 Excel nâng cao', 'IU09 PowerPoint nâng cao'] },
      { month: 'Cột mốc 2', title: 'Về đích và nhận chứng chỉ nâng cao', text: 'Tổng ôn tập, luyện đề sát hạch và tham gia kỳ thi cuối cùng để khẳng định năng lực.', chips: ['Bộ đề sát hạch', 'Thi lý thuyết và thực hành'] },
    ],
    rows: [
      { stage: 'Khởi động', time: 'Giai đoạn đầu', focus: 'Windows, quản lý tập tin, phần mềm tiện ích (IU01, IU02, IU06)', check: 'Thao tác quản lý tệp tin, thư mục và tìm kiếm', out: 'Nền tảng số vững chắc' },
      { stage: 'Cột mốc 1', time: 'Khóa CNTT cơ bản', focus: 'Word, Excel, PowerPoint cơ bản (IU03, IU04, IU05)', check: 'Kỳ thi cấp chứng chỉ Ứng dụng CNTT cơ bản', out: 'Chứng chỉ Ứng dụng CNTT cơ bản' },
      { stage: 'Tăng tốc', time: 'Khóa CNTT nâng cao', focus: 'Word, Excel, PowerPoint nâng cao (IU07, IU08, IU09)', check: 'Thực hành các tính năng chuyên sâu', out: 'Kỹ năng xử lý dữ liệu và tự động hóa văn phòng' },
      { stage: 'Cột mốc 2', time: 'Cuối khóa nâng cao', focus: 'Ôn tập bộ đề luyện thi sát hạch thực tế', check: 'Thi trắc nghiệm lý thuyết và thực hành trên máy', out: 'Chứng chỉ Ứng dụng CNTT nâng cao' },
    ],
  },
  standardsCert: 'Tổ chức thi chứng chỉ Ứng dụng CNTT cơ bản và nâng cao theo Thông tư 03, dùng phôi bằng chuẩn của Bộ Giáo dục và Đào tạo, có giá trị vô thời hạn trên toàn quốc.',
} satisfies GroupCopy;
