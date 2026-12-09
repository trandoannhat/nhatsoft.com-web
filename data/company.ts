export const CONTACT_INFO = {
  hotlineRaw: process.env.NEXT_PUBLIC_CONTACT_PHONE || "0937120121",
  hotlineDisplay:
    process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY || "0937 120 121",
  zaloUrl: `https://zalo.me/${process.env.NEXT_PUBLIC_ZALO_PHONE || "0937120121"}`,
  email: "doannhatit@gmail.com",
  apiBaseUrl: (
    process.env.NEXT_PUBLIC_API_URL || "https://api.nhatsoft.com/api/v1"
  ).replace(/\/+$/, ""),
  tenantHost: process.env.NEXT_PUBLIC_TENANT_HOST || "nhatsoft.com",
} as const;

export interface CompanyStat {
  value: string;
  label: string;
  desc: string;
  color?: string;
}

export interface ServiceCore {
  icon: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface WorkflowStep {
  step: string;
  title: string;
  desc: string;
}

export const COMPANY_STATS: CompanyStat[] = [
  {
    value: "10+",
    label: "Năm kinh nghiệm",
    desc: "Phát triển phần mềm và hệ thống Web",
  },
  {
    value: "Web",
    label: "Nền tảng chính",
    desc: "Ứng dụng Web và hệ thống quản trị",
  },
  {
    value: ".NET",
    label: "Công nghệ chủ đạo",
    desc: "Xây dựng hệ thống Backend và API",
  },
  {
    value: "Flexible",
    label: "Mô hình triển khai",
    desc: "Linh hoạt theo yêu cầu dự án",
  },
];

export const SERVICES: ServiceCore[] = [
  {
    icon: "corporate_fare",
    title: "Business Applications",
    desc: "Phát triển các hệ thống phần mềm phục vụ quản lý, vận hành và số hóa quy trình nghiệp vụ cho doanh nghiệp.",
    tags: ["Web Application", "Business System", "Management"],
  },
  {
    icon: "cloud_sync",
    title: "Web & SaaS Architecture",
    desc: "Thiết kế kiến trúc ứng dụng Web có khả năng mở rộng, hỗ trợ Multi-Tenant, phân quyền và triển khai trên môi trường Cloud.",
    tags: ["Multi-Tenant", "RBAC", "Cloud"],
  },
  {
    icon: "terminal",
    title: "Custom Development",
    desc: "Phát triển các ứng dụng và hệ thống Web theo yêu cầu nghiệp vụ, tập trung vào tính thực tế, khả năng mở rộng và bảo trì.",
    tags: [".NET", "React", "Next.js"],
  },
  {
    icon: "integration_instructions",
    title: "System Integration",
    desc: "Xây dựng API và kết nối giữa các hệ thống, hỗ trợ trao đổi dữ liệu và tích hợp các dịch vụ bên ngoài.",
    tags: ["REST API", "Integration", "Database"],
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Phân tích",
    desc: "Tìm hiểu yêu cầu, nghiệp vụ và xác định phạm vi của hệ thống.",
  },
  {
    step: "02",
    title: "Thiết kế",
    desc: "Thiết kế kiến trúc, cơ sở dữ liệu và luồng sử dụng phù hợp với yêu cầu.",
  },
  {
    step: "03",
    title: "Phát triển",
    desc: "Phát triển theo từng giai đoạn, ưu tiên tính ổn định và khả năng mở rộng.",
  },
  {
    step: "04",
    title: "Kiểm thử",
    desc: "Kiểm tra chức năng, dữ liệu và các trường hợp sử dụng trước khi triển khai.",
  },
  {
    step: "05",
    title: "Triển khai",
    desc: "Đưa hệ thống vào môi trường sử dụng và cấu hình theo nhu cầu thực tế.",
  },
  {
    step: "06",
    title: "Vận hành",
    desc: "Theo dõi, bảo trì và tiếp tục hoàn thiện hệ thống theo nhu cầu sử dụng.",
  },
];