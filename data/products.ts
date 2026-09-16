export interface TechStack {
  name: string;
  iconName: string;
  color: string;
  bg: string;
}

export interface VisualShowcase {
  imagePath: string;
  title: string;
  desc: string;
  icon: string;
  bgColor: string;
}

export interface Product {
  id: string;
  title: string;
  version: string;
  lastUpdate: string;
  desc: string;
  fullDescription: string;
  categoryId: string;

  // Giữ lại để tương thích với các component hiện tại.
  // Không sử dụng như thông tin thương mại trên website.
  price?: string;

  // Giữ lại để tương thích với UI cũ.
  badge?: string;
  badgeColor?: string;

  iconName: string;

  techStack: TechStack[];
  features: string[];

  // Chỉ sử dụng khi cần mở showcase/demo kỹ thuật.
  demoUrl?: string;

  visualShowcases?: VisualShowcase[];
}

/**
 * ============================================================
 * PROJECT CATEGORIES
 * ============================================================
 *
 * NhatSoft được định vị theo hướng:
 * Software Development & Technology
 *
 * Tập trung vào:
 * - Web Application
 * - Software Development
 * - System Architecture
 * - API & Integration
 * - Technical Showcase
 */
export const CATEGORIES = [
  {
    id: "all",
    name: "Tổng quan",
    iconName: "Layout",
  },
  {
    id: "webapp",
    name: "Hệ thống Web",
    iconName: "Layout",
  },
  {
    id: "platform",
    name: "Nền tảng & API",
    iconName: "Server",
  },
  {
    id: "prototype",
    name: "Nghiên cứu & Prototype",
    iconName: "Code",
  },
  {
    id: "development",
    name: "Phát triển phần mềm",
    iconName: "Briefcase",
  },
];

/**
 * ============================================================
 * PROJECTS / TECHNICAL SHOWCASE
 * ============================================================
 *
 * Các project được trình bày dưới dạng:
 * - Technical Showcase
 * - Project Example
 * - System Architecture
 * - Web Application
 *
 * Không sử dụng như catalogue sản phẩm thương mại.
 */
export const PRODUCTS: Product[] = [
  // ==========================================================
  // 01. BUSINESS DATA MANAGEMENT
  // ==========================================================
  {
    id: "budget-management",

    title: "Business Data Management System",

    version: "Web Application",

    lastUpdate: "2026",

    desc: "Hệ thống Web quản lý dữ liệu nghiệp vụ, quy trình xử lý và tổng hợp thông tin theo từng đơn vị sử dụng.",

    fullDescription:
      "Mô hình hệ thống được xây dựng để số hóa các quy trình nghiệp vụ có nhiều bước xử lý và dữ liệu liên quan. Kiến trúc được tổ chức theo module, hỗ trợ quản lý dữ liệu tập trung, phân quyền theo đơn vị và tổng hợp thông tin phục vụ vận hành.",

    categoryId: "webapp",

    iconName: "AccountBalance",

    techStack: [
      {
        name: ".NET 8",
        iconName: "DotNet",
        color: "text-purple-600",
        bg: "bg-purple-50",
      },
      {
        name: "Next.js",
        iconName: "NextJs",
        color: "text-slate-900",
        bg: "bg-slate-100",
      },
      {
        name: "PostgreSQL",
        iconName: "Database",
        color: "text-blue-600",
        bg: "bg-blue-50",
      },
    ],

    features: [
      "Quản lý dữ liệu nghiệp vụ tập trung",
      "Quản lý quy trình xử lý theo từng bước",
      "Phân loại dữ liệu theo đơn vị",
      "Theo dõi trạng thái xử lý",
      "Tổng hợp dữ liệu theo kỳ",
      "Hỗ trợ nhập dữ liệu từ Excel",
      "Báo cáo và biểu mẫu",
      "Phân quyền người dùng",
      "Quản lý vai trò và đơn vị",
      "Lưu vết thao tác trên hệ thống",
    ],

    visualShowcases: [
      {
        imagePath: "/images/projects/showcase/resource-data-01.jpg",
        title: "Data Overview",
        desc: "Giao diện tổng quan giúp theo dõi dữ liệu và các chỉ số vận hành.",
        icon: "Dashboard",
        bgColor: "bg-blue-50",
      },
      {
        imagePath: "/images/projects/showcase/resource-data-02.jpg",
        title: "Data Management",
        desc: "Giao diện quản lý và xử lý dữ liệu nghiệp vụ trên nền tảng Web.",
        icon: "Assessment",
        bgColor: "bg-emerald-50",
      },
      {
        imagePath: "/images/projects/showcase/resource-data-03.jpg",
        title: "Reports & Analysis",
        desc: "Tra cứu, tổng hợp và phân tích dữ liệu phục vụ vận hành.",
        icon: "TrendingUp",
        bgColor: "bg-violet-50",
      },
    ],
  },

  // ==========================================================
  // 02. RESOURCE MANAGEMENT
  // ==========================================================
  {
    id: "inventory-management",

    title: "Resource Management System",

    version: "Web Application",

    lastUpdate: "2026",

    desc: "Hệ thống Web quản lý dữ liệu tài nguyên, giao dịch và theo dõi số liệu theo thời gian.",

    fullDescription:
      "Mô hình hệ thống tập trung vào việc quản lý danh mục, giao dịch và số liệu theo từng loại tài nguyên. Giao diện được thiết kế nhằm giảm thao tác nhập liệu, hỗ trợ kiểm tra dữ liệu và tổng hợp thông tin phục vụ vận hành.",

    categoryId: "webapp",

    iconName: "Inventory",

    techStack: [
      {
        name: ".NET 8",
        iconName: "DotNet",
        color: "text-purple-600",
        bg: "bg-purple-50",
      },
      {
        name: "React",
        iconName: "React",
        color: "text-cyan-600",
        bg: "bg-cyan-50",
      },
      {
        name: "PostgreSQL",
        iconName: "Database",
        color: "text-blue-600",
        bg: "bg-blue-50",
      },
    ],

    features: [
      "Quản lý danh mục dữ liệu",
      "Quản lý nhóm tài nguyên",
      "Quản lý giao dịch",
      "Theo dõi số liệu hiện tại",
      "Kiểm soát dữ liệu bất thường",
      "Hỗ trợ xử lý theo FIFO",
      "Nhập dữ liệu từ Excel",
      "Đối chiếu dữ liệu",
      "Xuất báo cáo và biểu mẫu",
      "Khóa dữ liệu theo trạng thái",
      "Theo dõi lịch sử thay đổi",
    ],

    visualShowcases: [
      {
        imagePath: "/images/projects/showcase/resource-data-01.jpg",
        title: "Data Overview",
        desc: "Tổng quan dữ liệu và các chỉ số được tổ chức trực quan.",
        icon: "Analytics",
        bgColor: "bg-blue-50",
      },
      {
        imagePath: "/images/projects/showcase/resource-data-02.jpg",
        title: "Data Operations",
        desc: "Theo dõi và xử lý dữ liệu phục vụ hoạt động vận hành.",
        icon: "TableChart",
        bgColor: "bg-emerald-50",
      },
      {
        imagePath: "/images/projects/showcase/resource-data-03.jpg",
        title: "Business Analytics",
        desc: "Phân tích dữ liệu và hỗ trợ quá trình ra quyết định.",
        icon: "Assessment",
        bgColor: "bg-violet-50",
      },
    ],
  },

  // ==========================================================
  // 03. SERVICE OPERATIONS
  // ==========================================================
  {
    id: "service-management",

    title: "Service Operations System",

    version: "Web Application",

    lastUpdate: "2026",

    desc: "Mô hình hệ thống Web quản lý quy trình dịch vụ, lịch làm việc và dữ liệu vận hành.",

    fullDescription:
      "Mô hình quản lý vận hành được xây dựng để minh họa cách tổ chức dữ liệu, lịch làm việc và quy trình xử lý trên nền tảng Web. Kiến trúc có thể mở rộng theo đặc thù nghiệp vụ của từng hệ thống.",

    categoryId: "webapp",

    iconName: "CalendarMonth",

    techStack: [
      {
        name: ".NET",
        iconName: "DotNet",
        color: "text-purple-600",
        bg: "bg-purple-50",
      },
      {
        name: "React",
        iconName: "React",
        color: "text-cyan-600",
        bg: "bg-cyan-50",
      },
      {
        name: "PostgreSQL",
        iconName: "Database",
        color: "text-blue-600",
        bg: "bg-blue-50",
      },
    ],

    features: [
      "Quản lý dữ liệu nghiệp vụ",
      "Quản lý danh mục",
      "Quản lý lịch làm việc",
      "Theo dõi trạng thái xử lý",
      "Quản lý người thực hiện",
      "Theo dõi dữ liệu giao dịch",
      "Lịch sử hoạt động",
      "Phân quyền người dùng",
      "Hỗ trợ nhiều đơn vị sử dụng",
      "Responsive Web Interface",
    ],

    visualShowcases: [
      {
        imagePath: "/images/projects/showcase/service-operations-01.jpg",
        title: "Schedule Management",
        desc: "Giao diện quản lý lịch và các hoạt động theo thời gian.",
        icon: "CalendarMonth",
        bgColor: "bg-blue-50",
      },
      {
        imagePath: "/images/projects/showcase/service-operations-02.jpg",
        title: "Planning",
        desc: "Tổ chức lịch làm việc và các hoạt động vận hành.",
        icon: "EventAvailable",
        bgColor: "bg-emerald-50",
      },
      {
        imagePath: "/images/projects/showcase/service-operations-03.jpg",
        title: "Workflow",
        desc: "Minh họa quy trình xử lý công việc trên nền tảng số.",
        icon: "AccountTree",
        bgColor: "bg-violet-50",
      },
    ],
  },

  // ==========================================================
  // 04. PEOPLE & WORKFLOW
  // ==========================================================
  {
    id: "hr-management",

    title: "People & Workflow System",

    version: "Web Application",

    lastUpdate: "2026",

    desc: "Mô hình hệ thống quản lý thông tin người dùng, tổ chức và quy trình nội bộ trên nền tảng Web.",

    fullDescription:
      "Hệ thống minh họa cách tổ chức dữ liệu người dùng, đơn vị, vai trò và các quy trình nội bộ trên một nền tảng Web. Kiến trúc module hóa cho phép mở rộng thêm các nghiệp vụ theo nhu cầu của từng hệ thống.",

    categoryId: "webapp",

    iconName: "People",

    techStack: [
      {
        name: ".NET 8",
        iconName: "DotNet",
        color: "text-purple-600",
        bg: "bg-purple-50",
      },
      {
        name: "React",
        iconName: "React",
        color: "text-cyan-600",
        bg: "bg-cyan-50",
      },
      {
        name: "PostgreSQL",
        iconName: "Database",
        color: "text-blue-600",
        bg: "bg-blue-50",
      },
    ],

    features: [
      "Quản lý thông tin người dùng",
      "Quản lý đơn vị và tổ chức",
      "Quản lý vai trò",
      "Quản lý dữ liệu nhân sự",
      "Theo dõi quá trình làm việc",
      "Quản lý dữ liệu thời gian",
      "Quản lý quy trình phê duyệt",
      "Phân quyền theo vai trò",
      "Thông báo trạng thái",
      "Responsive Web Interface",
    ],

    visualShowcases: [
      {
        imagePath: "/images/projects/showcase/workflow-01.jpg",
        title: "Team Workspace",
        desc: "Môi trường làm việc và phối hợp trên nền tảng số.",
        icon: "Groups",
        bgColor: "bg-blue-50",
      },
      {
        imagePath: "/images/projects/showcase/workflow-02.jpg",
        title: "Project Workflow",
        desc: "Minh họa quá trình phối hợp và xử lý công việc.",
        icon: "AccountTree",
        bgColor: "bg-emerald-50",
      },
      {
        imagePath: "/images/projects/showcase/workflow-03.jpg",
        title: "Information Flow",
        desc: "Tổ chức và trao đổi dữ liệu trong quy trình vận hành.",
        icon: "Hub",
        bgColor: "bg-violet-50",
      },
    ],
  },

  // ==========================================================
  // 05. MULTI-TENANT APPLICATION PLATFORM
  // ==========================================================
  {
    id: "saas-core-engine",

    title: "Multi-Tenant Application Platform",

    version: "Architecture Showcase",

    lastUpdate: "2026",

    desc: "Kiến trúc nền tảng ứng dụng Web hỗ trợ Multi-Tenant, phân quyền động, xác thực và quản lý cấu trúc tổ chức.",

    fullDescription:
      "Nền tảng kiến trúc được xây dựng nhằm minh họa cách tổ chức một hệ thống Web nhiều đơn vị sử dụng trên cùng một nền tảng. Kiến trúc tập trung vào khả năng phân tách dữ liệu, quản lý quyền truy cập, cấu trúc tổ chức, audit và khả năng mở rộng theo module.",

    categoryId: "platform",

    iconName: "Hub",

    techStack: [
      {
        name: ".NET 8",
        iconName: "DotNet",
        color: "text-purple-600",
        bg: "bg-purple-50",
      },
      {
        name: "Next.js",
        iconName: "NextJs",
        color: "text-slate-900",
        bg: "bg-slate-100",
      },
      {
        name: "PostgreSQL",
        iconName: "Database",
        color: "text-blue-600",
        bg: "bg-blue-50",
      },
      {
        name: "Docker",
        iconName: "Docker",
        color: "text-blue-500",
        bg: "bg-blue-50",
      },
    ],

    features: [
      "Multi-Tenant Architecture",
      "Dynamic RBAC",
      "Dynamic ACL",
      "JWT Authentication",
      "Organization & Unit Structure",
      "Dynamic Menu Permission",
      "Audit Log",
      "API Versioning",
      "Module-based Architecture",
      "Clean Architecture",
      "Domain-Driven Design",
      "Repository & Unit of Work",
      "PostgreSQL Support",
      "SQL Server Support",
      "Docker Deployment",
    ],

    visualShowcases: [
      {
        imagePath: "/images/projects/showcase/platform-01.jpg",
        title: "Infrastructure",
        desc: "Hạ tầng phục vụ triển khai các hệ thống Web và API.",
        icon: "Dns",
        bgColor: "bg-blue-50",
      },
      {
        imagePath: "/images/projects/showcase/platform-02.jpg",
        title: "Application Platform",
        desc: "Mô hình nền tảng ứng dụng Web có khả năng mở rộng.",
        icon: "Hub",
        bgColor: "bg-emerald-50",
      },
      {
        imagePath: "/images/projects/showcase/platform-03.jpg",
        title: "Development Architecture",
        desc: "Môi trường phát triển và xây dựng các ứng dụng phần mềm.",
        icon: "Architecture",
        bgColor: "bg-violet-50",
      },
    ],
  },

  // ==========================================================
  // 06. SCHEDULING & OPERATIONS
  // ==========================================================
  {
    id: "operation-management",

    title: "Scheduling & Operations Platform",

    version: "Web Application",

    lastUpdate: "2026",

    desc: "Mô hình hệ thống quản lý lịch, tài nguyên, trạng thái sử dụng và dữ liệu vận hành theo thời gian.",

    fullDescription:
      "Hệ thống minh họa mô hình quản lý hoạt động dựa trên lịch và phân bổ tài nguyên theo thời gian. Kiến trúc tập trung vào việc tổ chức lịch, trạng thái, dữ liệu giao dịch và báo cáo vận hành.",

    categoryId: "webapp",

    iconName: "EventAvailable",

    techStack: [
      {
        name: ".NET",
        iconName: "DotNet",
        color: "text-purple-600",
        bg: "bg-purple-50",
      },
      {
        name: "React",
        iconName: "React",
        color: "text-cyan-600",
        bg: "bg-cyan-50",
      },
      {
        name: "SQL Server",
        iconName: "Database",
        color: "text-red-600",
        bg: "bg-red-50",
      },
      {
        name: "PostgreSQL",
        iconName: "Database",
        color: "text-blue-600",
        bg: "bg-blue-50",
      },
    ],

    features: [
      "Quản lý lịch theo thời gian",
      "Theo dõi trạng thái sử dụng",
      "Quản lý tài nguyên",
      "Thiết lập quy tắc theo thời gian",
      "Theo dõi dữ liệu hoạt động",
      "Quản lý thông tin liên quan",
      "Lịch sử giao dịch",
      "Tương tác kéo thả",
      "Mã QR cho các quy trình liên quan",
      "Báo cáo tổng hợp",
    ],

    visualShowcases: [
      {
        imagePath: "/images/projects/showcase/scheduling-01.jpg",
        title: "Schedule Overview",
        desc: "Tổng quan lịch và các hoạt động được tổ chức theo thời gian.",
        icon: "CalendarMonth",
        bgColor: "bg-blue-50",
      },
      {
        imagePath: "/images/projects/showcase/scheduling-02.jpg",
        title: "Planning Workflow",
        desc: "Quản lý kế hoạch và cập nhật trạng thái hoạt động.",
        icon: "EventAvailable",
        bgColor: "bg-emerald-50",
      },
      {
        imagePath: "/images/projects/showcase/scheduling-03.jpg",
        title: "Digital Planning",
        desc: "Mô hình lập kế hoạch và quản lý lịch trên nền tảng Web.",
        icon: "Schedule",
        bgColor: "bg-violet-50",
      },
    ],
  },

  // ==========================================================
  // 07. WEB DEVELOPMENT
  // ==========================================================
  {
    id: "web-development",

    title: "Web Development & UI Engineering",

    version: "Development Showcase",

    lastUpdate: "2026",

    desc: "Phát triển Website, Web Application và giao diện quản trị theo yêu cầu kỹ thuật của từng dự án.",

    fullDescription:
      "Nhóm dự án tập trung vào khả năng phát triển giao diện và hệ thống Web từ Website giới thiệu đến các ứng dụng quản trị nghiệp vụ. Công nghệ được lựa chọn linh hoạt dựa trên yêu cầu, quy mô và khả năng vận hành của từng hệ thống.",

    categoryId: "development",

    iconName: "Language",

    techStack: [
      {
        name: "React",
        iconName: "React",
        color: "text-cyan-600",
        bg: "bg-cyan-50",
      },
      {
        name: "Next.js",
        iconName: "NextJs",
        color: "text-slate-900",
        bg: "bg-slate-100",
      },
      {
        name: ".NET",
        iconName: "DotNet",
        color: "text-purple-600",
        bg: "bg-purple-50",
      },
      {
        name: "WordPress",
        iconName: "WordPress",
        color: "text-blue-600",
        bg: "bg-blue-50",
      },
    ],

    features: [
      "Website giới thiệu doanh nghiệp",
      "Website giới thiệu dịch vụ",
      "Website quản lý nội dung",
      "Web Application",
      "Admin Dashboard",
      "Responsive UI",
      "REST API Integration",
      "Database Integration",
      "Authentication & Authorization",
      "Tối ưu cấu trúc và khả năng mở rộng",
    ],

    visualShowcases: [
      {
        imagePath: "/images/projects/showcase/web-dev-01.jpg",
        title: "Software Development",
        desc: "Môi trường phát triển ứng dụng Web và phần mềm.",
        icon: "Code",
        bgColor: "bg-blue-50",
      },
      {
        imagePath: "/images/projects/showcase/web-dev-02.jpg",
        title: "Web Engineering",
        desc: "Phát triển giao diện và hệ thống Web theo yêu cầu.",
        icon: "Terminal",
        bgColor: "bg-emerald-50",
      },
      {
        imagePath: "/images/projects/showcase/web-dev-03.jpg",
        title: "Development Workspace",
        desc: "Môi trường làm việc phục vụ phát triển và kiểm thử phần mềm.",
        icon: "Laptop",
        bgColor: "bg-violet-50",
      },
    ],
  },
];

/**
 * ============================================================
 * HELPERS
 * ============================================================
 */

/**
 * Lấy danh sách project theo category.
 */
export const getProjectsByCategory = (categoryId: string): Product[] => {
  if (!categoryId || categoryId === "all") {
    return PRODUCTS;
  }

  return PRODUCTS.filter((project) => project.categoryId === categoryId);
};

/**
 * Tìm project theo ID.
 *
 * Giữ nguyên ID cũ để không ảnh hưởng đến route
 * hoặc component đang sử dụng /projects/[id].
 */
export const getProjectById = (id: string): Product | undefined => {
  return PRODUCTS.find((project) => project.id === id);
};
