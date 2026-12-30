// Openings carried over from the old site (src/mocks/jobs.mock.tsx at a6d9aab); update deadlines here when a round closes.
export interface Job {
  slug: string;
  title: string;
  dept: string;
  type: string;
  place: string;
  deadline: string;
  salary: string;
  headcount: string;
  summary: string;
  desc: string[];
  reqs: string[];
  bens: string[];
}

export const JOBS: Job[] = [
  {
    "slug": "giao-vien-stem-robot",
    "title": "Giáo viên STEM Robot",
    "dept": "Trung tâm tin học ERG",
    "type": "Toàn thời gian",
    "place": "TP Hồ Chí Minh",
    "deadline": "28/02/2026",
    "salary": "Thỏa thuận",
    "headcount": "3",
    "summary": "Tuyển dụng Giáo viên dạy Lập trình Robot, STEM cho học sinh, môi trường sáng tạo, thu nhập hấp dẫn.",
    "desc": [
      "Giảng dạy các bộ môn STEM, Lập trình Robot, Lắp ráp mô hình thông minh cho học sinh theo chương trình của Trung tâm.",
      "Hướng dẫn học sinh thực hành, rèn luyện tư duy logic và kỹ năng giải quyết vấn đề qua các dự án công nghệ.",
      "Soạn thảo giáo án, bài giảng và chuẩn bị học cụ, thiết bị Robot trước khi lên lớp.",
      "Tổ chức và hướng dẫn học sinh tham gia các buổi học thử (Demo), các cuộc thi Robotic trong và ngoài trung tâm.",
      "Đánh giá quá trình học tập và trao đổi với phụ huynh về sự tiến bộ của học sinh."
    ],
    "reqs": [
      "Tốt nghiệp Cao đẳng/Đại học chuyên ngành CNTT, Kỹ thuật máy tính, Cơ điện tử hoặc các khối ngành Kỹ thuật (Bách Khoa...).",
      "Chấp nhận cả Giáo viên Tiếng Anh và Giáo viên Vật Lý có đam mê công nghệ và yêu thích đổi mới phương pháp dạy.",
      "Yêu thích trẻ em, yêu thích công việc giảng dạy và có khả năng truyền cảm hứng.",
      "Ưu tiên ứng viên có kiến thức về ngôn ngữ lập trình (Scratch, Python, C++...) hoặc các bộ kit Lego Education, Arduino.",
      "Có khả năng giao tiếp tốt, kiên nhẫn và nhiệt tình."
    ],
    "bens": [
      "Thu nhập hấp dẫn (Lương cứng + Phụ cấp), mức lương thỏa thuận theo năng lực.",
      "ĐẶC BIỆT: Có thưởng thêm (bonus) khi học sinh đăng ký học chính thức sau các buổi dạy thử (Demo).",
      "Được đào tạo chuyên sâu về phương pháp dạy học STEM và quy trình vận hành Robot.",
      "Cơ hội tham gia dẫn dắt đội tuyển thi đấu các giải Robotic lớn.",
      "Môi trường làm việc trẻ trung, sáng tạo, tiếp cận công nghệ mới."
    ]
  },
  {
    "slug": "giao-vien",
    "title": "Giáo viên tin học",
    "dept": "Trung tâm tin học ERG",
    "type": "Từ thứ Hai đến thứ Bảy",
    "place": "TP Hồ Chí Minh",
    "deadline": "28/02/2026",
    "salary": "Thỏa thuận",
    "headcount": "5",
    "summary": "Trung tâm tin học ERG tuyển dụng giáo viên tin học, trợ giảng dạy các chương trình tin học văn phòng như chứng chỉ MOS, IC3...",
    "desc": [
      "Tham gia giảng dạy các chương trình Tin học Văn phòng: MOS, IC3, CNTT Cơ Bản (CCA), CNTT Nâng Cao (CCB).",
      "Làm việc tại các chi nhánh của Trung tâm tin học ERG hoặc các trường TIỂU HỌC, THCS, THPT đối tác.",
      "Soạn thảo giáo án, bài giảng theo khung chương trình.",
      "Theo dõi, đánh giá kết quả học tập của học sinh."
    ],
    "reqs": [
      "Tốt nghiệp Đại học chuyên ngành Sư phạm Tin học, CNTT hoặc các ngành liên quan.",
      "Ưu tiên ứng viên có kinh nghiệm giảng dạy, hoặc làm việc trong môi trường giáo dục/trung tâm đào tạo.",
      "Thành thạo kỹ năng CNTT cơ bản và nâng cao (Word, Excel, PowerPoint, Internet, lập trình cơ bản…).",
      "Ưu tiên có các chứng chỉ Tin Học chuẩn Quốc Tế: IC3/IC3 SPARK, MOS WORD, MOS EXCEL, MOS POWERPOINT….",
      "Có kỹ năng sư phạm: truyền đạt dễ hiểu, tạo động lực học tập.",
      "Có khả năng quản lý lớp học, làm việc nhóm, sáng tạo trong dạy học.",
      "Biết sử dụng phần mềm quản lý học sinh, lớp học trực tuyến là một lợi thế."
    ],
    "bens": [
      "Mức lương cạnh tranh, thưởng theo năng lực giảng dạy.",
      "Được đóng BHXH, BHYT theo quy định nhà nước.",
      "Môi trường làm việc giáo dục, trẻ trung, chuyên nghiệp.",
      "Cơ hội thăng tiến lên Quản lý chuyên môn."
    ]
  },
  {
    "slug": "tro-giang",
    "title": "Trợ giảng",
    "dept": "Trung tâm tin học ERG",
    "type": "Từ thứ Hai đến thứ Bảy",
    "place": "TP Hồ Chí Minh",
    "deadline": "28/02/2026",
    "salary": "Thỏa thuận",
    "headcount": "5",
    "summary": "Trung tâm tin học ERG tuyển dụng trợ giảng dạy các chương trình tin học văn phòng như chứng chỉ MOS, IC3...",
    "desc": [
      "Tham gia giảng dạy các chương trình Tin học Văn phòng: MOS, IC3, CNTT Cơ Bản (CCA), CNTT Nâng Cao (CCB).",
      "Làm việc tại các chi nhánh của Trung tâm tin học ERG hoặc các trường TIỂU HỌC, THCS, THPT đối tác.",
      "Soạn thảo giáo án, bài giảng theo khung chương trình.",
      "Theo dõi, đánh giá kết quả học tập của học sinh."
    ],
    "reqs": [
      "Tốt nghiệp Đại học chuyên ngành Sư phạm Tin học, CNTT hoặc các ngành liên quan.",
      "Ưu tiên ứng viên có kinh nghiệm giảng dạy, hoặc làm việc trong môi trường giáo dục/trung tâm đào tạo.",
      "Thành thạo kỹ năng CNTT cơ bản và nâng cao (Word, Excel, PowerPoint, Internet, lập trình cơ bản…).",
      "Ưu tiên có các chứng chỉ Tin Học chuẩn Quốc Tế: IC3/IC3 SPARK, MOS WORD, MOS EXCEL, MOS POWERPOINT….",
      "Có kỹ năng sư phạm: truyền đạt dễ hiểu, tạo động lực học tập.",
      "Có khả năng quản lý lớp học, làm việc nhóm, sáng tạo trong dạy học.",
      "Biết sử dụng phần mềm quản lý học sinh, lớp học trực tuyến là một lợi thế."
    ],
    "bens": [
      "Mức lương cạnh tranh, thưởng theo năng lực giảng dạy.",
      "Được đóng BHXH, BHYT theo quy định nhà nước.",
      "Môi trường làm việc giáo dục, trẻ trung, chuyên nghiệp.",
      "Cơ hội thăng tiến lên Quản lý chuyên môn."
    ]
  },
  {
    "slug": "nhan-vien-giao-vu",
    "title": "Nhân viên giáo vụ",
    "dept": "Trung tâm tin học ERG",
    "type": "Từ thứ Hai đến thứ Bảy",
    "place": "TP Hồ Chí Minh",
    "deadline": "28/02/2026",
    "salary": "Thỏa thuận",
    "headcount": "5",
    "summary": "Trung tâm tin học ERG tuyển dụng giáo vụ",
    "desc": [
      "Cập nhật, lưu trữ và quản lý thông tin học sinh, giáo trình, tài liệu, ngân hàng đề và các báo cáo liên quan.",
      "Hỗ trợ Giáo viên và các bộ phận khác trong công tác giảng dạy, tổ chức lớp học, lịch học",
      "Theo dõi, quản lý thời gian làm việc của Giáo viên, bộ phận hỗ trợ.",
      "Tiếp nhận và xử lý các yêu cầu hỗ trợ hành chính, học vụ từ các phòng ban khác",
      "Hỗ trợ tổ chức các sự kiện, hoạt động nội bộ của Trung tâm.",
      "Giải quyết các vấn đề phát sinh trong quá trình vận hành tại Trung tâm.",
      "Phối hợp chặt chẽ với các bộ phận khác để đảm bảo hoạt động chung diễn ra thuận lợi, hiệu quả."
    ],
    "reqs": [
      "Ưu tiên nữ",
      "Tốt nghiệp Cao đẳng, Đại học ",
      "Có kỹ năng tổ chức, sắp xếp công việc và xử lý tình huống tốt.",
      "Thành thạo tin học văn phòng (Word, Excel, PowerPoint, Google Sheet,...).",
      "Ưu tiên có các chứng chỉ Tin Học chuẩn Quốc Tế: IC3/IC3 SPARK, MOS WORD, MOS EXCEL, MOS POWERPOINT….",
      "Kỹ năng giao tiếp, làm việc nhóm và xử lý tình huống linh hoạt.",
      "Ưu tiên ứng viên có kinh nghiệm làm việc tại Trung tâm giáo dục hoặc vị trí tương đương."
    ],
    "bens": [
      "Mức lương cạnh tranh, thưởng theo năng lực giảng dạy.",
      "Được đóng BHXH, BHYT theo quy định nhà nước.",
      "Môi trường làm việc giáo dục, trẻ trung, chuyên nghiệp.",
      "Cơ hội thăng tiến trong công việc"
    ]
  },
  {
    "slug": "nhan-vien-it",
    "title": "Nhân viên IT Helpdesk / Quản trị mạng",
    "dept": "Trung tâm tin học ERG",
    "type": "Từ thứ Hai đến thứ Bảy",
    "place": "TP Hồ Chí Minh",
    "deadline": "28/02/2026",
    "salary": "Thỏa thuận",
    "headcount": "3",
    "summary": "Tìm kiếm nhân viên IT chịu trách nhiệm vận hành hệ thống mạng, hỗ trợ kỹ thuật cho văn phòng và các cơ sở đào tạo.",
    "desc": [
      "Cài đặt, cấu hình và bảo trì hệ thống máy tính, mạng LAN/WAN, Wifi cho dự án và các đơn vị đối tác",
      "Set up các phòng học vi tính, hệ thống mạng,...",
      "Xử lý các sự cố máy tính về phần cứng & phần mềm",
      "Quản lý các thiết bị, cơ sở vật chất, bảo trì, nâng cấp, cơ sở vật chất.",
      "Hỗ trợ các công việc về kỹ thuật của Công ty. ",
      "Đảm bảo an toàn dữ liệu và bảo mật hệ thống."
    ],
    "reqs": [
      "Tốt nghiệp Cao đẳng/Đại học chuyên ngành CNTT, Điện tử viễn thông.",
      "Có ít nhất 1 năm kinh nghiệm ở vị trí tương đương.",
      "Am hiểu về hệ điều hành Windows, phần cứng máy tính và các thiết bị mạng (Router, Switch).",
      "Kỹ năng giải quyết vấn đề tốt, nhanh nhẹn, trung thực."
    ],
    "bens": [
      "Lương thỏa thuận theo năng lực. ",
      "Được lựa chọn và cởi mở đề xuất các công nghệ mới để sử dụng trong quá trình làm việc.",
      "Môi trường tạo điều kiện để các cá nhân thể hiện năng lực học tập và phát triển bản thân.",
      "Sếp luôn thấu hiểu, ghi nhận những đóng góp và luôn sẵn sàng thay đổi để thích nghi, đồng nghiệp luôn cởi mở chia sẻ, giúp đỡ. ",
      "Không gian làm việc tiện nghi, sáng tạo, giúp tăng cảm hứng làm việc. ",
      "Các quyền lợi khác theo quy định của luật lao động hiện hành."
    ]
  }
];

export const HIRING_STEPS = [
  { no: '1', title: 'Ứng tuyển', text: 'Ứng viên tìm hiểu vị trí và gửi hồ sơ CV.', textDetail: 'Gửi hồ sơ CV qua biểu mẫu trực tuyến.' },
  { no: '2', title: 'Sàng lọc hồ sơ', text: 'Bộ phận tuyển dụng chọn ứng viên phù hợp.', textDetail: 'Bộ phận tuyển dụng chọn ứng viên phù hợp.' },
  { no: '3', title: 'Kiểm tra năng lực', text: 'Đánh giá tư duy logic và kiến thức chuyên môn.', textDetail: 'Trực tuyến hoặc trực tiếp.' },
  { no: '4', title: 'Phỏng vấn', text: 'Gặp gỡ trực tiếp để đánh giá mức độ phù hợp.', textDetail: 'Gặp gỡ trực tiếp để đánh giá mức độ phù hợp.' },
  { no: '5', title: 'Thỏa thuận hợp đồng', text: 'Trao đổi chi tiết về lương và phúc lợi.', textDetail: 'Trao đổi chi tiết về lương và phúc lợi.' },
  { no: '6', title: 'Hoàn thiện hồ sơ', text: 'Nộp giấy tờ cần thiết để chính thức gia nhập.', textDetail: 'Nộp giấy tờ cần thiết để chính thức gia nhập.' },
];
