// ── Thông tin cá nhân (placeholder — sửa ở đây) ──────────────
export const profile = {
  name: 'Nguyễn Việt Phương',
  role: 'Full-Stack Developer',
  initial: 'NVP',
  email: 'nvp.1312.2001@gmail.com',
  phone: '0394704664',
  github: 'https://github.com/chickendata',
}

// ── Câu chữ xoay ở hero (theo ngôn ngữ) ──────────────────────
export const rotatorWords = {
  vi: ['CODE', 'SẢN PHẨM', 'TRẢI NGHIỆM', 'GIẢI PHÁP', 'REALTIME'],
  en: ['CODE', 'PRODUCTS', 'EXPERIENCES', 'SOLUTIONS', 'REALTIME'],
}

// ── 5 dự án trong folder buildinpublic (song ngữ) ────────────
export const projects = [
  {
    id: 'techvault',
    featured: true,
    color: 'c-pink',
    icon: '🛒',
    title: 'TechVault',
    tag: { vi: 'E-COMMERCE · FULL-STACK', en: 'E-COMMERCE · FULL-STACK' },
    badge: { vi: '★ DỰ ÁN ĐINH', en: '★ FLAGSHIP' },
    blurb: {
      vi: 'Sàn thương mại điện tử production-style: storefront cho khách + dashboard admin đầy đủ. Tích hợp thanh toán thật qua Stripe & VNPay, xác thực phân quyền, quản lý đơn & sản phẩm (CRUD), báo cáo doanh thu. Đây là dự án thể hiện kỹ năng end-to-end rõ nhất.',
      en: 'A production-style e-commerce platform: a customer storefront plus a full admin dashboard. Real payments via Stripe & VNPay, role-based auth, product & order management (CRUD) and revenue reports. The project that best shows my end-to-end skills.',
    },
    highlights: {
      vi: ['Thanh toán thật Stripe + VNPay', 'Dashboard admin + CRUD sản phẩm/đơn', 'Auth phân quyền, báo cáo doanh thu'],
      en: ['Real Stripe + VNPay checkout', 'Admin dashboard + product/order CRUD', 'Role-based auth & revenue reports'],
    },
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'Auth.js v5', 'Stripe', 'VNPay', 'Tailwind v4', 'PostgreSQL'],
    note: {
      icon: '💳',
      vi: 'Demo dùng Stripe ở chế độ sandbox — không mất tiền thật. Khi thanh toán hãy nhập thẻ test: 4242 4242 4242 4242, ngày hết hạn bất kỳ trong tương lai, CVC 3 số bất kỳ. Lần truy cập đầu có thể chậm vài giây do server & database khởi động lại (cold start).',
      en: 'Demo runs Stripe in sandbox mode — no real charge. At checkout use the test card: 4242 4242 4242 4242, any future expiry date, any 3-digit CVC. The first visit may take a few seconds while the server & database wake up (cold start).',
    },
    links: [
      { label: { vi: '↗ Live demo', en: '↗ Live demo' }, href: 'https://techvault-nextjs-ecommerce.vercel.app/en', alt: false },
      { label: { vi: '⌥ Source code', en: '⌥ Source code' }, href: 'https://github.com/chickendata/techvault-nextjs-ecommerce', alt: true },
    ],
  },
  {
    id: 'poker',
    color: 'c-green',
    icon: '🃏',
    title: 'Poker Play',
    tag: { vi: 'GAME · REALTIME', en: 'GAME · REALTIME' },
    blurb: {
      vi: "Game Texas Hold'em nhiều người chơi realtime. Server WebSocket bằng Colyseus quản lý phòng & logic ván bài, client Next.js 15 + React 19. Tổ chức theo pnpm monorepo, share types & logic.",
      en: "A realtime multiplayer Texas Hold'em game. A Colyseus WebSocket server handles rooms & game logic, with a Next.js 15 + React 19 client. Organised as a pnpm monorepo sharing types & logic.",
    },
    highlights: {
      vi: ['Server realtime Colyseus (WebSocket)', 'Đồng bộ ván bài nhiều người chơi', 'Monorepo pnpm chia sẻ types & logic'],
      en: ['Realtime Colyseus WebSocket server', 'Synced multiplayer game state', 'pnpm monorepo sharing types & logic'],
    },
    stack: ['Colyseus', 'WebSocket', 'Next.js 15', 'React 19', 'pnpm monorepo', 'Docker'],
    note: {
      icon: '💤',
      vi: 'Backend đang "ngủ" để tiết kiệm tài nguyên. Khi cần test, lần truy cập đầu hãy chờ ~30–60s để server khởi động lại rồi mới vào chơi.',
      en: 'The backend is "asleep" to save resources. When testing, allow ~30–60s on first visit for the server to wake up before playing.',
    },
    links: [
      { label: { vi: '↗ Live demo', en: '↗ Live demo' }, href: 'https://poker-play-web.vercel.app/', alt: false },
      { label: { vi: '⌥ Source code', en: '⌥ Source code' }, href: 'https://github.com/chickendata/poker_play', alt: true },
    ],
  },
  {
    id: 'qrmenu',
    color: 'c-cyan',
    icon: '🍜',
    title: 'QR Menu',
    tag: { vi: 'SAAS · MULTI-TENANT', en: 'SAAS · MULTI-TENANT' },
    blurb: {
      vi: 'SaaS gọi món tại bàn cho nhiều nhà hàng. Khách quét QR → chọn món, gọi nhân viên, báo thanh toán → quán nhận thông báo realtime (Telegram + dashboard). Đăng ký quán self-service.',
      en: 'A multi-tenant SaaS for table-side ordering across many restaurants. Guests scan a QR → pick dishes, call staff, request the bill → the venue gets realtime notifications (Telegram + dashboard). Self-service venue signup.',
    },
    highlights: {
      vi: ['Multi-tenant cho nhiều nhà hàng', 'Thông báo realtime qua Telegram', 'Đăng ký self-service + in mã QR'],
      en: ['Multi-tenant for many restaurants', 'Realtime Telegram notifications', 'Self-service signup + QR printing'],
    },
    stack: ['Next.js 14', 'Prisma', 'SQLite/PG', 'Telegram Bot', 'Multi-tenant', 'Realtime'],
    note: {
      icon: '🚀',
      vi: 'Dự án đang được phát triển tích cực để đưa vào sử dụng thực tế — tính năng sẽ liên tục được cập nhật. Lần truy cập đầu có thể chậm vài giây do server & database khởi động lại (cold start).',
      en: 'Actively being developed toward real-world production — features are updated continuously. The first visit may take a few seconds while the server & database wake up (cold start).',
    },
    links: [
      { label: { vi: '↗ Live demo', en: '↗ Live demo' }, href: 'https://qrcode-menu-nine.vercel.app/', alt: false },
      { label: { vi: '⌥ Source code', en: '⌥ Source code' }, href: 'https://github.com/chickendata/qrcode_menu', alt: true },
    ],
  },
  {
    id: 'ai',
    color: 'c-purple',
    icon: '🤖',
    title: 'AI Assistant',
    tag: { vi: 'AI · LLM APP', en: 'AI · LLM APP' },
    blurb: {
      vi: 'Trợ lý AI chat giao diện hiện đại: stream từng chữ, đa phiên có lưu lịch sử, nhập ảnh đa phương thức, phân tích tài liệu (PDF/TXT/MD/CSV). Backend gọi API thuần — không phụ thuộc SDK nào.',
      en: 'A modern AI chat assistant: streams token-by-token, multi-session with saved history, multimodal image input, document analysis (PDF/TXT/MD/CSV). The backend calls the API directly — no SDK dependency.',
    },
    highlights: {
      vi: ['Chat stream từng chữ', 'Nhập ảnh & phân tích tài liệu', 'Đa phiên, lưu lịch sử localStorage'],
      en: ['Token-by-token streaming chat', 'Image input & document analysis', 'Multi-session history in localStorage'],
    },
    stack: ['Vanilla JS', 'LLM API', 'Streaming', 'Multimodal', 'Serverless', 'Vercel'],
    links: [
      { label: { vi: '↗ Live demo', en: '↗ Live demo' }, href: 'https://api-gemini-delta.vercel.app/', alt: false },
      { label: { vi: '⌥ Source code', en: '⌥ Source code' }, href: 'https://github.com/chickendata/api_gemini', alt: true },
    ],
  },
  {
    id: 'pecora',
    color: 'c-orange',
    icon: '💎',
    title: 'PECORA Japan',
    tag: { vi: 'E-COMMERCE · CLIENT NHẬT', en: 'E-COMMERCE · JAPAN CLIENT' },
    blurb: {
      vi: 'Website thương mại điện tử cho một thương hiệu trang sức cao cấp tại Nhật Bản (trang sức cho giày, nhẫn, dây chuyền). Dựng cho khách hàng thật là đại diện phía Nhật: storefront đa bộ sưu tập, giỏ hàng & tài khoản, gallery và trang tin, hỗ trợ đa ngôn ngữ. Dự án client thực tế đang chạy production.',
      en: 'An e-commerce site for a luxury Japanese jewelry brand (shoe jewelry, rings, chains). Built for a real client — the Japan-side representative: a multi-collection storefront, cart & accounts, gallery and stories, multi-language support. A real client project running in production.',
    },
    highlights: {
      vi: ['Khách hàng thật tại Nhật Bản (production)', 'Storefront đa bộ sưu tập + giỏ hàng & tài khoản', 'Đa ngôn ngữ, tối ưu ảnh & SEO'],
      en: ['Real client in Japan (in production)', 'Multi-collection storefront + cart & accounts', 'Multi-language, image optimization & SEO'],
    },
    stack: ['Next.js', 'TypeScript', 'E-commerce', 'i18n', 'SEO', 'Vercel'],
    note: {
      icon: '🔒',
      vi: 'Dự án thương mại cho khách hàng — theo thỏa thuận, mã nguồn không được công khai. Bạn có thể xem trực tiếp sản phẩm đang chạy qua live demo.',
      en: 'A commercial client project — per agreement, the source code is private. You can view the live product directly via the demo.',
    },
    links: [
      { label: { vi: '↗ Live site', en: '↗ Live site' }, href: 'http://pecora-japan.com/', alt: false },
    ],
  },
]

// ── Số liệu (label song ngữ) ─────────────────────────────────
export const stats = [
  { value: 5, suffix: '', label: { vi: 'Dự án build', en: 'Projects built' } },
  { value: 12, suffix: '+', label: { vi: 'Công nghệ', en: 'Technologies' } },
  { value: 100, suffix: '%', label: { vi: 'Build in public', en: 'Build in public' } },
  { value: 2026, suffix: '', label: { vi: 'Sẵn sàng từ', en: 'Available since' } },
]

// ── Kỹ năng (trung lập ngôn ngữ) ─────────────────────────────
export const skills = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Prisma',
  'PostgreSQL', 'WebSocket', 'Colyseus', 'Stripe', 'REST / API', 'LLM / AI',
  'Docker', 'Linux', 'nginx', 'Git', 'Vercel', 'UI / UX',
]
