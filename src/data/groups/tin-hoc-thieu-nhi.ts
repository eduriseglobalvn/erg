// Old-site copy for Tin học Thiếu nhi (src/app/@tinhocthieunhi and src/components/tinhocthieunhi at a6d9aab).
import type { GroupCopy } from '@/data/programs';

export default {
  why: [
    { title: 'Học qua kéo thả và viết code', text: 'Trẻ bắt đầu với Scratch kéo thả như lắp Lego, sau đó có thể chuyển sang Python để làm quen lập trình dòng lệnh.' },
    { title: 'Phát triển tư duy máy tính', text: 'Rèn tính kiên trì, cẩn thận, tư duy logic và cách diễn đạt ý tưởng chặt chẽ.' },
    { title: 'Sáng tạo sản phẩm của riêng mình', text: 'Trẻ tự thiết kế trò chơi, thiệp điện tử, phim hoạt hình hoặc game 2D và dự án cuối khóa.' },
    { title: 'Kỹ năng mềm đi kèm', text: 'Trẻ biết phân chia, phối hợp làm việc nhóm, thuyết trình và giải thích mạch lạc.' },
  ],
  whyTitle: 'Khơi dậy đam mê công nghệ cho trẻ 6 – 15 tuổi',
  whyText: 'Thông qua lập trình Scratch và Python, trẻ được trang bị tư duy máy tính, logic và kỹ năng giải quyết vấn đề, là bước đệm vững chắc để trở thành công dân số toàn cầu.',
  coursesTitle: 'Hai hướng tiếp cận: Scratch và Python',
  courses: [
    {
      slug: 'lap-trinh-scratch', title: 'Lập trình Scratch', level: 'Tiểu học (từ lớp 4)',
      text: 'Khơi dậy tư duy sáng tạo thông qua ngôn ngữ lập trình kéo thả trực quan, giúp trẻ biến ý tưởng thành game và phim hoạt hình.',
      facts: '12 buổi · Sáng 2 - 4 - 6',
      overviewTitle: 'Lập trình kéo thả để làm game và phim hoạt hình',
      overview: 'Scratch là phần mềm lập trình đồ họa dành cho trẻ em. Thay vì viết lệnh phức tạp, các em kéo thả và lắp ghép các khối lệnh đầy màu sắc như chơi Lego, từ đó tạo ra trò chơi thú vị, rèn tư duy lập trình và tính kiên trì.',
      targets: [
        'Học sinh chưa biết gì về lập trình, muốn bắt đầu từ con số 0.',
        'Học sinh từ lớp 4 bắt đầu làm quen với tư duy máy tính.',
        'Học sinh yêu thích game, muốn tự tay thiết kế trò chơi riêng.',
      ],
      modules: [
        { title: 'Tư duy máy tính và làm quen Scratch', text: 'Làm quen giao diện, tư duy máy tính và tọa độ; tạo sprites, chuyển động và vẽ hình.' },
        { title: 'Âm thanh và điều khiển', text: 'Âm thanh trong Scratch, điều khiển rẽ nhánh và vòng lặp.' },
        { title: 'Hội thoại và cảm biến', text: 'Hội thoại, truyền thông và cảm biến giữa các nhân vật.' },
        { title: 'Dự án cuối khóa', text: 'Thực hiện dự án học tập, hoàn thiện sản phẩm, thuyết trình và đánh giá.' },
      ],
      levels: [
        { title: 'Bài 1 – 4', text: 'Tư duy máy tính, sprites và chuyển động, vẽ hình, âm thanh.' },
        { title: 'Bài 5 – 8', text: 'Điều khiển rẽ nhánh (2 phần) và vòng lặp (2 phần).' },
        { title: 'Bài 9 – 12', text: 'Hội thoại, cảm biến, dự án học tập, thuyết trình và đánh giá.' },
      ],
      examIntro: 'Khóa học gồm 12 buổi và kết thúc bằng buổi hoàn thiện dự án, thuyết trình và đánh giá. Các khóa học được thiết kế phù hợp với khung năng lực số của Bộ Giáo dục và Đào tạo.',
      benefits: [
        'Rèn tính kiên trì, cẩn thận trong học tập và cuộc sống.',
        'Kích thích trí tưởng tượng và biết chọn lọc, thử nghiệm ý tưởng mới.',
        'Biết xử lý lỗi (debug) và tìm giải pháp thay thế.',
        'Rèn kỹ năng làm việc nhóm và thuyết trình mạch lạc.',
      ],
      faqs: [
        { q: 'Con chưa biết gì về lập trình có học được Scratch không?', a: 'Có. Khóa học dành cho học sinh chưa biết gì về lập trình, bắt đầu từ con số 0 và từ lớp 4.' },
        { q: 'Khóa Scratch gồm bao nhiêu buổi?', a: 'Khóa gồm 12 buổi, học vào buổi sáng các ngày thứ 2, 4, 6.' },
      ],
      duration: '12 buổi', issuer: 'Trung tâm tin học ERG',
    },
    {
      slug: 'lap-trinh-python-thieu-nhi', title: 'Lập trình Python thiếu nhi', level: 'THCS (từ lớp 6)',
      text: 'Tiếp cận ngôn ngữ lập trình thực tế số 1 thế giới, rèn tư duy logic, kỹ năng giải quyết vấn đề và xử lý dữ liệu.',
      facts: '12 buổi · Chiều 2 - 4 - 6',
      overviewTitle: 'Bước đệm trở thành lập trình viên',
      overview: 'Python là ngôn ngữ mạnh mẽ, dễ đọc, được dùng rộng rãi trong AI, Web và Data Science. Khóa học giúp học sinh THCS làm quen lập trình dòng lệnh và tạo ra sản phẩm thực tế như game 2D đơn giản, chương trình tính toán thông minh.',
      targets: [
        'Học sinh từ lớp 6 trở lên có đam mê và muốn tìm hiểu về ngôn ngữ lập trình.',
        'Học sinh có định hướng theo đuổi công nghệ và trở thành lập trình viên trong tương lai.',
        'Học sinh muốn chuyển từ lập trình kéo thả (Scratch) sang lập trình dòng lệnh.',
      ],
      modules: [
        { title: 'Cú pháp và biến cơ bản', text: 'Bắt đầu với Python, biến, nhập xuất, kiểu dữ liệu số và xâu.' },
        { title: 'Cấu trúc điều khiển và vòng lặp', text: 'Rẽ nhánh if/elif/else, vòng lặp for và while.' },
        { title: 'Chương trình con', text: 'Khai báo và gọi hàm kèm bài tập minh họa.' },
        { title: 'Game và ứng dụng nhỏ', text: 'Mini project với Pygame, hoàn thiện dự án, sửa lỗi và báo cáo cuối khóa.' },
      ],
      levels: [
        { title: 'Bài 1 – 3', text: 'Bắt đầu với Python, biến và cú pháp, kiểu dữ liệu số.' },
        { title: 'Bài 4 – 8', text: 'Rẽ nhánh, vòng lặp for và while, hàm, kiểu dữ liệu xâu.' },
        { title: 'Bài 9 – 12', text: 'Mini projects với Pygame, hoàn thiện dự án, debug, tổng kết và báo cáo.' },
      ],
      examIntro: 'Khóa học gồm 12 buổi và kết thúc bằng buổi tổng kết, trình bày sản phẩm, kiểm tra và đánh giá cuối khóa.',
      benefits: [
        'Tiếp cận ngôn ngữ lập trình thực tế số 1 thế giới hiện nay.',
        'Hiểu bản chất máy tính: biến, vòng lặp, hàm, cấu trúc dữ liệu.',
        'Tự lập trình game đơn giản và game giao diện 2D với Pygame.',
        'Nền tảng để tiếp cận AI và khoa học dữ liệu sau này.',
      ],
      faqs: [
        { q: 'Con đã học Scratch có chuyển sang Python được không?', a: 'Được. Khóa dành cho học sinh muốn chuyển từ lập trình kéo thả (Scratch) sang lập trình dòng lệnh.' },
        { q: 'Khóa Python gồm bao nhiêu buổi?', a: 'Khóa gồm 12 buổi, học vào buổi chiều các ngày thứ 2, 4, 6.' },
        { q: 'Học xong con làm được sản phẩm gì?', a: 'Các em tạo được game đơn giản giao diện 2D với Pygame và các chương trình tính toán thông minh.' },
      ],
      duration: '12 buổi', issuer: 'Trung tâm tin học ERG',
    },
  ],
  steps: [
    { month: 'Bước 1', title: 'Chọn hướng học', text: 'Chọn Scratch nếu trẻ thích vẽ, sáng tạo; chọn Python nếu trẻ thích toán, logic.' },
    { month: 'Bước 2', title: 'Học tư duy máy tính', text: 'Làm quen khối lệnh hoặc cú pháp, biến, rẽ nhánh và vòng lặp.' },
    { month: 'Bước 3', title: 'Làm dự án', text: 'Tự tạo game, hoạt hình hoặc ứng dụng nhỏ theo ý tưởng của mình.' },
    { month: 'Bước 4', title: 'Thuyết trình và đánh giá', text: 'Trình bày sản phẩm, kiểm tra và đánh giá cuối khóa.' },
  ],
  stepsTitle: 'Từ làm quen đến sản phẩm cuối khóa',
  stepsText: 'Mỗi khóa gồm 12 buổi và kết thúc bằng dự án, thuyết trình và đánh giá.',
  certsHeading: 'Kết quả sau khóa học',
  certsText: 'Trẻ hoàn thành khóa với sản phẩm do chính mình thiết kế. Các khóa học được thiết kế phù hợp với khung năng lực số của Bộ Giáo dục và Đào tạo.',
  certs: [
    { title: 'Scratch: game và phim hoạt hình', text: 'Trẻ tự tạo được trò chơi, thiệp điện tử và phim hoạt hình để khoe với gia đình và bạn bè.' },
    { title: 'Python: chương trình và game 2D', text: 'Viết chương trình giải toán, xử lý dữ liệu và làm game đơn giản với Pygame.' },
  ],
  roadmap: {
    text: 'Hai hướng tiếp cận công nghệ độc lập dành cho học sinh Tiểu học và THCS: lộ trình sáng tạo với Scratch và lộ trình tư duy với Python.',
    eyebrow: 'Hai lộ trình độc lập', heading: 'Chọn lộ trình phù hợp với con',
    lead: 'Tùy sở thích của trẻ, thích vẽ và sáng tạo hay thích toán và logic, phụ huynh chọn lộ trình phù hợp nhất. Cả hai lộ trình đều được thiết kế chuẩn sư phạm cho học sinh Tiểu học và THCS.',
    stages: [
      { month: 'Lộ trình sáng tạo', title: 'Scratch', text: 'Phù hợp với trẻ thích hình ảnh, âm thanh, vẽ tranh và kể chuyện. Trẻ làm quen các khối lệnh màu sắc, không cần gõ phím, rồi tự tạo trò chơi, thiệp điện tử và phim hoạt hình.', chips: ['Kéo - thả', 'Game và phim hoạt hình', 'Trí tưởng tượng'] },
      { month: 'Lộ trình tư duy', title: 'Python', text: 'Phù hợp với trẻ thích toán học, giải đố, tò mò về cách máy tính hoạt động. Trẻ học cú pháp, biến, vòng lặp, viết chương trình giải toán, xử lý dữ liệu và làm game trí tuệ.', chips: ['Lập trình dòng lệnh', 'Giải quyết vấn đề', 'Nền tảng AI và dữ liệu'] },
    ],
    rows: [
      { stage: 'Scratch', time: '12 buổi', focus: 'Tư duy máy tính, sprites, rẽ nhánh, vòng lặp, cảm biến', check: 'Thuyết trình và đánh giá dự án', out: 'Game và phim hoạt hình do trẻ tự làm' },
      { stage: 'Python', time: '12 buổi', focus: 'Biến, rẽ nhánh, vòng lặp, hàm, xâu, Pygame', check: 'Kiểm tra và đánh giá cuối khóa', out: 'Game 2D đơn giản và chương trình tính toán' },
    ],
  },
  standardsCert: 'Khóa học được thiết kế phù hợp với khung năng lực số của Bộ Giáo dục và Đào tạo; trẻ hoàn thành khóa với sản phẩm cuối khóa do chính mình tạo ra.',
} satisfies GroupCopy;
