import { createContext, useContext, useEffect, useState } from 'react'

// ── Từ điển giao diện (vi / en) ──────────────────────────────
const dict = {
  vi: {
    nav: { projects: '_dự-án', stats: '_số-liệu', about: '_về-tôi', contact: '→ liên hệ' },
    hero: {
      open: 'SẴN SÀNG NHẬN VIỆC',
      loc: '📍 Việt Nam · Remote',
      line1: 'XÂY SẢN PHẨM,',
      line2: 'KHÔNG CHỈ',
      sub: 'Xin chào, tôi là <b>{name}</b> — một <b>{role}</b> mê xây sản phẩm từ con số 0: từ e-commerce thật, game realtime, SaaS đa nhà hàng, cho tới ứng dụng AI. <b>Build in public.</b>',
      cta1: 'XEM DỰ ÁN ↓',
      cta2: 'LIÊN HỆ TÔI',
      building: '● đang build in public',
      tap: 'bấm thử xem 👀',
    },
    sec: {
      work: 'DỰ ÁN', workEm: 'NỔI BẬT',
      workDesc: '5 sản phẩm thật, mỗi cái giải một bài toán khác nhau — từ thanh toán thật, realtime, multi-tenant SaaS, AI đến e-commerce cho khách Nhật. Tất cả đều build in public.',
      num: 'SỐ', numEm: 'BIẾT NÓI',
      about: 'VỀ', aboutEm: 'TÔI',
      aboutDesc: 'Tôi học bằng cách xây thật. Mỗi dự án là một bài toán mới và một cơ hội để làm chủ thêm một mảnh của stack.',
    },
    about: {
      p1: 'Tôi là một <b>Full-Stack Developer</b> tin vào việc <b>build in public</b> — học bằng cách ship sản phẩm thật chứ không chỉ làm tutorial. Từ tích hợp thanh toán thật, dựng server realtime, tới làm SaaS multi-tenant và app AI, tôi thích đụng vào toàn bộ vòng đời sản phẩm.',
      p2: 'Bên cạnh frontend, tôi cũng đào sâu <b>hạ tầng &amp; DevOps</b>: Docker, Linux, nginx, triển khai. Mục tiêu của tôi là viết code sạch, UI có gu, và sản phẩm thực sự chạy được tới tay người dùng.',
      cta: '↓ Cùng làm gì đó hay ho',
      skills: '🛠️ Bộ kỹ năng',
    },
    contact: {
      h: 'CÙNG XÂY', hl: 'THỨ GÌ ĐÓ',
      p: 'Bạn đang tìm một dev biết ship sản phẩm thật từ đầu tới cuối? Mình đang mở cơ hội hợp tác &amp; công việc mới.',
      email: '✉ Email tôi', github: '⌥ GitHub', phone: '☎ Gọi / Zalo',
    },
    footer: {
      design: 'Thiết kế neo-brutalist · React CSR (Vite)',
      tag: '// build in public · component-based · zero UI framework',
    },
    slides: {
      prev: 'Trước', next: 'Sau', drag: '← kéo / vuốt để lướt →',
      hl: 'Điểm nổi bật', grid: 'Lưới', slide: 'Slide', view: 'Kiểu xem',
    },
    linkHint: '⌥ thêm link sau ⤴',
  },

  en: {
    nav: { projects: '_work', stats: '_numbers', about: '_about', contact: '→ contact' },
    hero: {
      open: 'OPEN TO WORK',
      loc: '📍 Vietnam · Remote',
      line1: 'BUILD PRODUCTS,',
      line2: 'NOT JUST',
      sub: "Hi, I'm <b>{name}</b> — a <b>{role}</b> who loves building products from scratch: real e-commerce, realtime games, multi-tenant SaaS, and AI apps. <b>Build in public.</b>",
      cta1: 'SEE PROJECTS ↓',
      cta2: 'CONTACT ME',
      building: '● building in public',
      tap: 'go on, tap 👀',
    },
    sec: {
      work: 'FEATURED', workEm: 'WORK',
      workDesc: '5 real products, each solving a different problem — from real payments, realtime and multi-tenant SaaS to AI and e-commerce for a Japan client. All built in public.',
      num: 'BY THE', numEm: 'NUMBERS',
      about: 'ABOUT', aboutEm: 'ME',
      aboutDesc: 'I learn by building for real. Every project is a new problem and a chance to master one more piece of the stack.',
    },
    about: {
      p1: "I'm a <b>Full-Stack Developer</b> who believes in <b>building in public</b> — learning by shipping real products, not just tutorials. From real payment integration to realtime servers, multi-tenant SaaS and AI apps, I like touching the whole product lifecycle.",
      p2: 'Beyond frontend, I dig into <b>infrastructure &amp; DevOps</b>: Docker, Linux, nginx, deployment. My goal: clean code, tasteful UI, and products that actually ship to real users.',
      cta: "↓ Let's make something cool",
      skills: '🛠️ Skill set',
    },
    contact: {
      h: "LET'S BUILD", hl: 'SOMETHING',
      p: "Looking for a dev who can ship real products end to end? I'm open to collaboration &amp; new roles.",
      email: '✉ Email me', github: '⌥ GitHub', phone: '☎ Call / Zalo',
    },
    footer: {
      design: 'Neo-brutalist design · React CSR (Vite)',
      tag: '// build in public · component-based · zero UI framework',
    },
    slides: {
      prev: 'Prev', next: 'Next', drag: '← drag / swipe to slide →',
      hl: 'Highlights', grid: 'Grid', slide: 'Slide', view: 'View',
    },
    linkHint: '⌥ link coming soon ⤴',
  },
}

const get = (obj, key) => key.split('.').reduce((o, k) => (o == null ? o : o[k]), obj)

const I18nCtx = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = typeof localStorage !== 'undefined' && localStorage.getItem('lang')
    return saved === 'en' || saved === 'vi' ? saved : 'vi'
  })

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = (key, vars) => {
    let s = get(dict[lang], key)
    if (s == null) return key
    if (vars) for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k])
    return s
  }

  const toggle = () => setLang((l) => (l === 'vi' ? 'en' : 'vi'))

  return <I18nCtx.Provider value={{ lang, setLang, toggle, t }}>{children}</I18nCtx.Provider>
}

export const useI18n = () => useContext(I18nCtx)
