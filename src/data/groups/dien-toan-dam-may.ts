// Old-site copy for Điện toán đám mây (src/app/@dientoandammay and src/components/dientoandammay at a6d9aab).
import type { GroupCopy } from '@/data/programs';

const DURATION = 'Liên hệ để nhận lịch lớp gần nhất';
const ISSUER = 'Trung tâm tin học ERG';

export default {
  why: [
    { title: 'Đào tạo thực chiến AWS và DevOps', text: 'Chương trình tập trung vào kỹ năng triển khai, vận hành và bảo mật hệ thống trên các nền tảng Cloud hàng đầu thế giới.' },
    { title: 'Lộ trình từ nền tảng đến DevOps', text: 'Học viên đi từ Linux và mạng máy tính, qua dịch vụ AWS hoặc Azure, container, rồi đến tự động hóa quy trình triển khai.' },
    { title: 'Thực hành lab trên môi trường Cloud thật', text: 'Chương trình được chuẩn hóa và tập trung vào kỹ năng thực hành lab trên môi trường Cloud thật.' },
    { title: 'Chứng chỉ quốc tế', text: 'Học viên được định hướng tới chứng chỉ quốc tế và được tư vấn lộ trình học cá nhân hóa trước khi đăng ký.' },
  ],
  whyTitle: 'Làm chủ hạ tầng điện toán đám mây',
  whyText: 'Lộ trình từ con số không đến vị trí DevOps, giúp học viên triển khai, vận hành và bảo mật hệ thống trên nền tảng Cloud hàng đầu thế giới.',
  coursesTitle: 'Chương trình đào tạo thực chiến',
  courses: [
    {
      slug: 'cloud-admin',
      title: 'Cloud Administrator (AWS / Azure)',
      level: 'Foundation',
      text: 'Nhập môn điện toán đám mây: vận hành máy chủ ảo EC2, mạng VPC và quản trị người dùng IAM trên AWS hoặc Azure.',
      facts: 'EC2 · S3 · RDS · IAM',
      overviewTitle: 'Nhập môn điện toán đám mây trên AWS và Azure',
      overview: 'Khóa học giúp học viên vận hành máy chủ ảo, thiết lập mạng VPC và quản trị người dùng trên AWS hoặc Azure, làm nền cho các hướng DevOps và kiến trúc hệ thống.',
      targets: ['Người mới bắt đầu muốn theo nghề điện toán đám mây.', 'Người muốn làm kỹ sư hệ thống hoặc quản trị Cloud.'],
      modules: [
        { title: 'Dịch vụ cốt lõi', text: 'Làm quen các dịch vụ core như EC2, S3 và RDS.' },
        { title: 'Bảo mật và phân quyền IAM', text: 'Quản trị người dùng và phân quyền truy cập trên Cloud.' },
        { title: 'Máy chủ ảo và mạng VPC', text: 'Vận hành máy chủ ảo EC2 và cấu hình mạng VPC.' },
      ],
      levels: [{ title: 'Foundation', text: 'Cấp độ nền tảng của lộ trình Cloud tại ERG.' }],
      examIntro: 'Hình thức đánh giá và lịch học do ERG thông báo theo từng lớp.',
      benefits: ['Thực hành lab trên môi trường Cloud thật', 'Nền tảng để học tiếp DevOps hoặc kiến trúc'],
      faqs: [
        { q: 'Khóa Cloud Administrator học những dịch vụ nào?', a: 'Khóa học các dịch vụ core như EC2, S3, RDS cùng bảo mật và phân quyền IAM trên AWS hoặc Azure.' },
        { q: 'Học xong tôi có thể học tiếp gì?', a: 'Bạn có thể học tiếp khóa DevOps Engineer về Docker, Kubernetes và CI/CD, hoặc khóa Solutions Architect.' },
      ],
      duration: DURATION,
      issuer: ISSUER,
    },
    {
      slug: 'devops-engineer',
      title: 'DevOps Engineer',
      level: 'Professional',
      text: 'Làm chủ công nghệ container và quy trình phát triển phần mềm hiện đại với CI/CD tự động hóa.',
      facts: 'Docker · Kubernetes · Jenkins · GitLab CI',
      overviewTitle: 'Container và tự động hóa quy trình triển khai',
      overview: 'Khóa học đưa học viên từ container đến tự động hóa: đóng gói và điều phối container quy mô lớn, xây dựng pipeline CI/CD bằng Jenkins hoặc GitLab CI và quản lý hạ tầng bằng mã nguồn với Terraform.',
      targets: ['Người đã có nền tảng Cloud muốn trở thành DevOps Engineer.', 'Kỹ sư hệ thống muốn tự động hóa việc triển khai.'],
      modules: [
        { title: 'Docker và Kubernetes', text: 'Chuyển sang Microservices, đóng gói và điều phối container quy mô lớn.' },
        { title: 'CI/CD pipeline', text: 'Xây dựng quy trình tự động bằng Jenkins và GitLab CI.' },
        { title: 'Hạ tầng bằng mã nguồn', text: 'Quản lý hạ tầng bằng Terraform.' },
      ],
      levels: [{ title: 'Professional', text: 'Cấp độ chuyên nghiệp, hướng tới vị trí DevOps Engineer.' }],
      examIntro: 'Hình thức đánh giá và lịch học do ERG thông báo theo từng lớp.',
      benefits: ['Thực hành lab trên môi trường Cloud thật', 'Hướng tới vị trí DevOps Engineer'],
      faqs: [
        { q: 'Khóa DevOps Engineer có Docker và Kubernetes không?', a: 'Có. Khóa học đóng gói và điều phối container bằng Docker và Kubernetes, cùng pipeline CI/CD với Jenkins và GitLab CI.' },
        { q: 'Có học quản lý hạ tầng bằng mã nguồn không?', a: 'Có. Lộ trình bao gồm quản lý hạ tầng bằng mã nguồn với Terraform.' },
      ],
      duration: DURATION,
      issuer: ISSUER,
    },
    {
      slug: 'cloud-architect',
      title: 'Solutions Architect',
      level: 'Expert',
      text: 'Tư duy thiết kế hệ thống phân tán, chịu tải cao và tối ưu chi phí hạ tầng cho doanh nghiệp.',
      facts: 'Microservices · Terraform (IaC) · Security',
      overviewTitle: 'Thiết kế hệ thống phân tán, chịu tải cao',
      overview: 'Khóa học rèn tư duy thiết kế hệ thống phân tán đạt tính sẵn sàng cao (High Availability), tối ưu chi phí hạ tầng doanh nghiệp, với các mẫu thiết kế Microservices, Terraform (IaC) và bảo mật.',
      targets: ['Kỹ sư Cloud hoặc DevOps muốn lên vai trò kiến trúc sư giải pháp.', 'Người muốn thiết kế hạ tầng cho doanh nghiệp.'],
      modules: [
        { title: 'Microservices Design Patterns', text: 'Các mẫu thiết kế cho hệ thống phân tán.' },
        { title: 'Terraform (IaC) và bảo mật', text: 'Quản lý hạ tầng bằng mã nguồn và bảo mật hệ thống.' },
        { title: 'Tính sẵn sàng cao và chi phí', text: 'Thiết kế hệ thống chịu tải cao và tối ưu chi phí hạ tầng.' },
      ],
      levels: [{ title: 'Expert', text: 'Cấp độ chuyên gia của lộ trình Cloud tại ERG.' }],
      examIntro: 'Hình thức đánh giá và lịch học do ERG thông báo theo từng lớp.',
      benefits: ['Thực hành lab trên môi trường Cloud thật', 'Tư duy thiết kế hạ tầng cho doanh nghiệp'],
      faqs: [
        { q: 'Khóa Solutions Architect tập trung vào điều gì?', a: 'Tư duy thiết kế hệ thống phân tán, chịu tải cao (High Availability) và tối ưu chi phí hạ tầng doanh nghiệp.' },
        { q: 'Khóa học có nội dung bảo mật không?', a: 'Có. Khóa học gồm Terraform (IaC) và bảo mật bên cạnh các mẫu thiết kế Microservices.' },
      ],
      duration: DURATION,
      issuer: ISSUER,
    },
  ],
  steps: [
    { month: 'Giai đoạn 1', title: 'Nền tảng Linux và mạng', text: 'Xây nền vững chắc về hệ điều hành Linux và mạng máy tính cơ bản.' },
    { month: 'Giai đoạn 2', title: 'Dịch vụ Cloud', text: 'Làm chủ các dịch vụ cốt lõi EC2, S3, RDS, IAM và hiểu mô hình IaaS, PaaS.' },
    { month: 'Giai đoạn 3', title: 'Container hóa', text: 'Chuyển sang Microservices, đóng gói và điều phối container với Docker và Kubernetes.' },
    { month: 'Mục tiêu', title: 'DevOps Engineer', text: 'Tự động hóa triển khai bằng Jenkins và quản lý hạ tầng bằng Terraform.'
 },
  ],
  stepsTitle: 'Từ Linux đến DevOps Engineer',
  stepsText: 'Bốn bước chính của lộ trình Cloud DevOps. Xem chi tiết từng bước ở trang lộ trình.',
  certsHeading: 'Hướng tới chứng chỉ quốc tế và vị trí DevOps',
  certsText: 'Lộ trình Cloud DevOps kết thúc ở mục tiêu DevOps Engineer, giúp học viên sẵn sàng cho công việc và được định hướng tới chứng chỉ quốc tế.',
  certs: [
    { title: 'Cloud Administrator', text: 'Vận hành máy chủ ảo EC2, mạng VPC và quản trị IAM trên AWS hoặc Azure.' },
    { title: 'DevOps Engineer', text: 'Docker, Kubernetes, Jenkins, GitLab CI và Terraform cho quy trình triển khai tự động.' },
    { title: 'Solutions Architect', text: 'Thiết kế hệ thống phân tán, chịu tải cao và tối ưu chi phí hạ tầng doanh nghiệp.' },
  ],
  roadmap: {
    text: 'Lộ trình Cloud DevOps đi từ Linux và mạng, qua dịch vụ AWS hoặc Azure và container, đến tự động hóa triển khai với vị trí DevOps Engineer.',
    eyebrow: 'Lộ trình nghề nghiệp',
    heading: 'Lộ trình Cloud DevOps',
    lead: 'Mỗi giai đoạn có mục tiêu và công nghệ riêng, giúp học viên theo dõi tiến độ từ nền tảng đến khi sẵn sàng đi làm.',
    stages: [
      { month: 'Giai đoạn 1', title: 'Foundation', text: 'Xây dựng nền tảng vững chắc về hệ điều hành Linux và mạng máy tính cơ bản.', chips: ['Linux', 'Network'] },
      { month: 'Giai đoạn 2', title: 'Cloud Services', text: 'Làm chủ các dịch vụ cốt lõi EC2, S3, RDS, IAM. Hiểu rõ mô hình IaaS, PaaS.', chips: ['AWS', 'Azure', 'IAM'] },
      { month: 'Giai đoạn 3', title: 'Containerization', text: 'Chuyển đổi sang Microservices. Đóng gói và điều phối container quy mô lớn.', chips: ['Docker', 'Kubernetes'] },
      { month: 'Mục tiêu', title: 'DevOps Engineer', text: 'Tự động hóa quy trình triển khai bằng Jenkins và quản lý hạ tầng bằng mã nguồn với Terraform.', chips: ['CI/CD', 'Jenkins', 'Terraform'] },
    ],
    rows: [
      { stage: 'Foundation', time: 'Giai đoạn 1', focus: 'Linux và mạng máy tính cơ bản', check: 'Thực hành lab', out: 'Nền tảng vững chắc về hệ điều hành và mạng' },
      { stage: 'Cloud Services', time: 'Giai đoạn 2', focus: 'EC2, S3, RDS, IAM; mô hình IaaS, PaaS', check: 'Thực hành lab', out: 'Làm chủ dịch vụ cốt lõi AWS hoặc Azure' },
      { stage: 'Containerization', time: 'Giai đoạn 3', focus: 'Docker, Kubernetes, Microservices', check: 'Thực hành lab', out: 'Đóng gói và điều phối container quy mô lớn' },
      { stage: 'DevOps Engineer', time: 'Mục tiêu', focus: 'CI/CD với Jenkins, hạ tầng bằng mã nguồn với Terraform', check: 'Thực hành lab', out: 'Sẵn sàng đi làm ở vị trí DevOps' },
    ],
  },
  standardsCert: 'Học viên được định hướng tới chứng chỉ quốc tế trên nền tảng Cloud, sau lộ trình thực hành lab từ nền tảng đến DevOps.',
} satisfies GroupCopy;
