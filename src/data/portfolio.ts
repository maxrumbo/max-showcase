export type Lang = 'en' | 'id';
export type NestedTabId =
  | 'work'
  | 'projects'
  | 'leadership'
  | 'awards'
  | 'certifications';
export type DisciplineId = 'engineering' | 'leadership' | 'systems';
export type ProjectCategory = 'software' | 'ai-data' | 'systems';
export type WorkCategory = ProjectCategory;

export interface LocalizedText {
  en: string;
  id: string;
}

export interface MediaConfig {
  src?: string;
  slotFile: string;
  aspectLabel: string;
  alt: LocalizedText;
  hint: LocalizedText;
}

export interface DisciplineGroup {
  id: DisciplineId;
  tabLabel: LocalizedText;
  roleTag: LocalizedText;
  chips: string[];
}

export interface ProjectItem {
  id: string;
  projectKey: string;
  category: ProjectCategory;
  media: MediaConfig;
  title: string;
  subtitle: LocalizedText;
  role: LocalizedText;
  period: string;
  metricBadge: LocalizedText;
  context: LocalizedText;
  deliverables: {
    en: string[];
    id: string[];
  };
  stack: string[];
  link?: {
    url: string;
    label: LocalizedText;
  };
}

export interface ExperienceSubRole {
  id: string;
  title: LocalizedText;
  period: string;
  tags: string[];
  bullets: {
    en: string[];
    id: string[];
  };
}

export interface ExperienceEntry {
  id: string;
  logo: string;
  title: LocalizedText;
  organization: string;
  period: string;
  location: string;
  tags: string[];
  bullets: {
    en: string[];
    id: string[];
  };
  roles?: ExperienceSubRole[];
  link?: {
    url: string;
    label: LocalizedText;
  };
}

export interface EducationEntry {
  id: string;
  institution: string;
  logo?: string;
  degree: LocalizedText;
  period: LocalizedText;
  location: string;
  highlight: LocalizedText;
}

export interface LeadershipEntry {
  id: string;
  title: LocalizedText;
  organization: string;
  period: string;
  roleScope: LocalizedText;
  tags: string[];
  media: MediaConfig;
  detail: LocalizedText;
}

export interface AwardEntry {
  id: string;
  title: LocalizedText;
  issuer: string;
  year: string;
  category: LocalizedText;
  tags: string[];
  media: MediaConfig;
  extraMedia?: MediaConfig[];
  detail: LocalizedText;
}

export type CertBrandId =
  | 'dbs-dicoding'
  | 'aws'
  | 'ekraf-dicoding'
  | 'microsoft'
  | 'ibm'
  | 'google'
  | 'cisco';

export interface CertificationEntry {
  id: string;
  brand: CertBrandId;
  title: string;
  issuer: string;
  year: string;
  credentialId?: string;
  credentialUrl?: string;
  focus: LocalizedText;
  media: MediaConfig;
}

export const SITE_META = {
  name: 'Maxwell Avinda Rumahorbo',
  shortName: 'Maxwell Avinda',
  location: 'Pematangsiantar, Indonesia',
  email: 'maxrumbo06@gmail.com',
  whatsappHref: 'https://wa.me/6282183096287',
  whatsappNumber: '6282183096287',
  phoneDisplay: '+62 821-8309-6287',
  linkedin: 'https://www.linkedin.com/in/maxrumbo',
  github: 'https://github.com/maxrumbo',
  contactEndpoint: 'https://formspree.io/f/xoeweynk',
};

export const HERO_PORTRAIT: MediaConfig = {
  src: '/media/portrait.jpg',
  slotFile: 'portrait.jpg',
  aspectLabel: '1:1',
  alt: {
    en: 'Portrait of Maxwell Avinda Rumahorbo wearing the Institut Teknologi Del blazer',
    id: 'Foto profil Maxwell Avinda Rumahorbo mengenakan jas almamater Institut Teknologi Del',
  },
  hint: {
    en: 'Profile photo (1:1)',
    id: 'Foto profil (1:1)',
  },
};

export const UI_COPY = {
  skipToContent: {
    en: 'Skip to main content',
    id: 'Langsung ke konten utama',
  },
  nav: {
    themeToLight: { en: 'Switch to light mode', id: 'Ubah ke mode terang' },
    themeToDark: { en: 'Switch to dark mode', id: 'Ubah ke mode gelap' },
    langGroupLabel: { en: 'Language selection', id: 'Pilihan bahasa' },
  },
  hero: {
    roleTitle: {
      en: 'Software Engineer & Project Lead',
      id: 'Software Engineer & Project Lead',
    },
    summary: {
      en: 'Information Systems undergraduate at Institut Teknologi Del. I build full-stack web and API products while leading cross-functional teams—combining clean architecture with structured requirement and process analysis.',
      id: 'Mahasiswa Sistem Informasi di Institut Teknologi Del. Berpengalaman membangun aplikasi web full-stack dan REST API sambil memimpin tim lintas fungsi dengan pendekatan analisis kebutuhan dan alur sistem yang terstruktur.',
    },
    locationLine: {
      en: 'Pematangsiantar, North Sumatra, Indonesia',
      id: 'Pematangsiantar, Sumatera Utara, Indonesia',
    },
    letsTalk: {
      en: 'Let’s talk',
      id: 'Mari diskusi',
    },
  },
  nested: {
    tablistAria: {
      en: 'Portfolio and CV sections',
      id: 'Bagian portofolio dan CV',
    },
    tabs: {
      projects: { en: 'Projects', id: 'Proyek' },
      work: { en: 'Professional Experience', id: 'Pengalaman Profesional' },
      education: { en: 'Education', id: 'Pendidikan' },
      leadership: { en: 'Leadership', id: 'Kepemimpinan' },
      awards: { en: 'Awards', id: 'Penghargaan' },
      certifications: { en: 'Certifications', id: 'Sertifikat' },
    },
    projects: {
      filterAria: {
        en: 'Filter projects by scope',
        id: 'Filter proyek berdasarkan bidang',
      },
      filters: {
        all: { en: 'All', id: 'Semua' },
        software: { en: 'Software', id: 'Software' },
        aiData: { en: 'AI & Data', id: 'AI & Data' },
        systems: { en: 'Systems & Lead', id: 'Sistem & PM' },
      },
      inspectAction: { en: 'Details', id: 'Detail' },
      modal: {
        close: { en: 'Close', id: 'Tutup' },
        contextLabel: { en: 'Overview', id: 'Ringkasan' },
        deliverablesLabel: { en: 'Deliverables & Impact', id: 'Kontribusi & Dampak' },
        stackLabel: { en: 'Stack & Methods', id: 'Teknologi & Metode' },
      },
    },
    work: {
      detailsToggle: { en: 'Highlights', id: 'Rincian' },
    },
    leadership: {
      detailsToggle: { en: 'Note', id: 'Catatan' },
    },
  },
  contact: {
    heading: {
      en: 'Let’s talk about how we can work together!',
      id: 'Mari diskusi bagaimana kita bisa berkolaborasi!',
    },
    subtitle: {
      en: 'Open to Software Engineer, Project Lead, or Systems-focused internships and software projects.',
      id: 'Terbuka untuk kesempatan magang Software Engineer, Project Lead, atau kolaborasi proyek pengembangan sistem.',
    },
    fields: {
      name: { en: 'Your Name', id: 'Nama Anda' },
      namePlaceholder: { en: 'e.g. Budi Santoso', id: 'mis. Budi Santoso' },
      nameError: { en: 'Please enter your name.', id: 'Mohon isi nama Anda.' },
      company: { en: 'Company / Organization', id: 'Perusahaan / Organisasi' },
      companyPlaceholder: { en: 'Optional', id: 'Opsional' },
      email: { en: 'Email Address', id: 'Alamat Email' },
      emailPlaceholder: { en: 'you@example.com', id: 'anda@contoh.com' },
      emailError: {
        en: 'Enter an email address in the format you@example.com.',
        id: 'Masukkan email dengan format anda@contoh.com.',
      },
      phone: { en: 'Phone / WhatsApp', id: 'Nomor Telepon / WhatsApp' },
      phonePlaceholder: { en: '+62 8xx-xxxx-xxxx', id: '+62 8xx-xxxx-xxxx' },
      message: { en: 'A Few Words', id: 'Pesan Singkat' },
      messagePlaceholder: {
        en: 'Share your project idea, role, or timeline…',
        id: 'Ceritakan kebutuhan proyek, posisi, atau jadwal Anda…',
      },
      messageError: {
        en: 'Please enter a short message.',
        id: 'Mohon tulis pesan singkat terlebih dahulu.',
      },
    },
    submit: {
      en: 'Send Message',
      id: 'Kirim Pesan',
    },
    sending: {
      en: 'Sending…',
      id: 'Mengirim…',
    },
    emailOpenedStatus: {
      en: 'Your email client has been opened with your message. Prefer chat?',
      id: 'Aplikasi email Anda telah dibuka dengan draf pesan. Lebih nyaman lewat chat?',
    },
    whatsappAlt: {
      en: 'Send via WhatsApp instead',
      id: 'Kirim via WhatsApp saja',
    },
    sentSuccess: {
      en: 'Message sent. Thanks for reaching out!',
      id: 'Pesan terkirim. Terima kasih telah menghubungi!',
    },
    sentError: {
      en: 'Could not reach the endpoint directly. Try opening your email client or WhatsApp below.',
      id: 'Gagal mengirim langsung ke server. Silakan kirim lewat email atau WhatsApp di bawah.',
    },
    emailLabel: {
      en: 'Email',
      id: 'Email',
    },
    whatsappLabel: {
      en: 'WhatsApp / Phone',
      id: 'WhatsApp / Telepon',
    },
    copyright: {
      en: '© 2026 Maxwell Avinda Rumahorbo — Pematangsiantar, Indonesia',
      id: '© 2026 Maxwell Avinda Rumahorbo — Pematangsiantar, Indonesia',
    },
  },
};

export const DISCIPLINE_GROUPS: DisciplineGroup[] = [
  {
    id: 'engineering',
    tabLabel: { en: 'Engineering Skills', id: 'Engineering Skills' },
    roleTag: { en: 'Languages, Frameworks & Data', id: 'Bahasa, Framework & Database' },
    chips: [
      'Astro',
      'React',
      'Next.js',
      'TypeScript',
      'Go Fiber',
      'FastAPI',
      'Laravel',
      'Node.js',
      'Express',
      'Capacitor',
      'Python',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'RabbitMQ',
      'Docker',
      'Git',
    ],
  },
  {
    id: 'leadership',
    tabLabel: { en: 'Delivery & Systems', id: 'Delivery & Sistem' },
    roleTag: { en: 'Project Delivery & System Design', id: 'Manajemen Proyek & Analisis Sistem' },
    chips: [
      'GitHub Project',
      'GitHub Actions',
      'Notion',
      'Postman',
      'Swagger',
      'BPMN',
      'Requirements',
      'Sprint & WBS',
      'Pareto & Queuing',
      'COBIT & NIST',
    ],
  },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'work-it-del-group',
    logo: '/media/logos/it-del.jpg',
    title: {
      en: 'Institut Teknologi Del',
      id: 'Institut Teknologi Del',
    },
    organization: 'Contract · Aug 2025 – Present',
    period: 'Aug 2025 – Present',
    location: 'Laguboti, North Sumatra, Indonesia · On-site',
    tags: [],
    bullets: { en: [], id: [] },
    roles: [
      {
        id: 'work-asdos-ads',
        title: {
          en: 'Student Academic Assistant — Algorithm and Data Structure',
          id: 'Asisten Akademik — Struktur Data & Algoritma',
        },
        period: 'Sep 2026 – Present',
        tags: ['C', 'Data Structures', 'GitHub Actions'],
        bullets: {
          en: [
            'Mentored students in linear (Linked Lists, Stacks, Queues) and non-linear data structures (Trees, Graphs, Heaps) using C.',
            'Guided algorithmic problem-solving covering Sorting, Divide & Conquer, Graph Traversal (MST), and Dynamic Programming.',
            'Resolved GitHub Actions YAML configuration issues affecting lecturer-authored automated grading tests.',
          ],
          id: [
            'Membimbing mahasiswa dalam struktur data linear (Linked List, Stack, Queue) dan non-linear (Tree, Graph, Heap) memakai bahasa C.',
            'Mengajar teknik pemecahan masalah algoritmik: Sorting, Divide & Conquer, Graph Traversal (MST), dan Dynamic Programming.',
            'Memperbaiki konfigurasi YAML GitHub Actions pada repositori pengujian otomatis milik dosen.',
          ],
        },
      },
      {
        id: 'work-asdos-prosedural',
        title: {
          en: 'Student Academic Assistant — Procedural Programming',
          id: 'Asisten Akademik — Pemrograman Prosedural',
        },
        period: 'Jan – May 2026 · 5 mos',
        tags: ['C', 'C#', 'Git', 'GitHub Actions'],
        bullets: {
          en: [
            'Facilitated hands-on practicum sessions and debugging on procedural logic and problem-solving using C# and Git.',
            'Delivered C programming tutorials to 60 students and built structured exercise repositories with GitHub Actions.',
          ],
          id: [
            'Memandu sesi praktikum dan debugging logika pemrograman prosedural menggunakan C# serta ekosistem Git.',
            'Membawakan kelas tutorial pemrograman C untuk 60 mahasiswa lengkap dengan repositori latihan di GitHub Actions.',
          ],
        },
      },
      {
        id: 'work-asdos-visual',
        title: {
          en: 'Student Academic Assistant — Visual Programming',
          id: 'Asisten Akademik — Pemrograman Visual',
        },
        period: 'Aug – Dec 2025 · 5 mos',
        tags: ['Flowgorithm', 'Java', 'Git', 'SDLC'],
        bullets: {
          en: [
            'Mentored first-year students in foundational programming logic using Flowgorithm before syntax transition.',
            'Guided Java laboratory exercises alongside Git workflows and core SDLC discipline (awarded Certificate of Appreciation).',
          ],
          id: [
            'Membimbing mahasiswa memahami logika dasar pemrograman melalui Flowgorithm sebelum penulisan kode.',
            'Mendampingi praktikum Java, alur Git, serta dasar SDLC (meraih Certificate of Appreciation).',
          ],
        },
      },
    ],
  },
  {
    id: 'work-diskominfo',
    logo: '/media/logos/komdigi.png',
    title: {
      en: 'Full-Stack Developer Intern',
      id: 'Magang Full-Stack Developer',
    },
    organization: 'Dinas Komunikasi dan Informatika · Internship',
    period: 'Jun – Aug 2026 · 3 mos',
    location: 'Pematangsiantar, North Sumatra, Indonesia · On-site',
    tags: ['Laravel 13', 'MySQL 8.0', 'Docker', 'GitHub Project'],
    bullets: {
      en: [
        'Served as Project Manager leading a 10-student cross-campus team across UI/UX, database docs, and sprints.',
        'Migrated 11 public sections and 13 admin modules from CodeIgniter 3 to Laravel 13 & MySQL 8.0.',
        'Integrated Cloudflare Turnstile, Google Maps, SMTP subscriber mail, and Docker.',
      ],
      id: [
        'Berperan sebagai Project Manager yang memimpin tim 10 mahasiswa lintas kampus (UI/UX, database, dan sprint dev).',
        'Migrasi 11 bagian publik & 13 modul admin dari CodeIgniter 3 ke Laravel 13 & MySQL 8.0.',
        'Integrasi Cloudflare Turnstile, Google Maps, SMTP mailer, dan container Docker.',
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pardalani-software',
    projectKey: 'pardalani',
    category: 'software',
    media: {
      src: '/media/pardalani.jpg',
      slotFile: 'pardalani.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'PARDALANI hub dashboard and courier mobile app screenshot',
        id: 'Screenshot dashboard hub dan app kurir PARDALANI',
      },
      hint: {
        en: 'Live route map or courier app screen',
        id: 'Screenshot peta rute hub atau layar app kurir',
      },
    },
    title: 'PARDALANI',
    subtitle: {
      en: 'Courier & Hub Logistics Platform',
      id: 'Platform Logistik Kurir & Hub',
    },
    role: {
      en: 'Independent Software Engineer',
      id: 'Software Engineer Independen',
    },
    period: 'Nov 2026 – Present',
    metricBadge: {
      en: '500 CSV rows / 0.1s',
      id: '500 CSV / 0,1 dtk',
    },
    context: {
      en: 'Independently engineered a logistics suite pairing a live-map coordinator dashboard with a Capacitor courier mobile app and Go Fiber API.',
      id: 'Platform logistik mandiri yang menghubungkan dashboard peta rute koordinator dengan aplikasi mobile kurir Capacitor dan REST API Go Fiber.',
    },
    deliverables: {
      en: [
        'Built live-map route planning enforcing courier vehicle capacity and work shift constraints.',
        'Engineered high-speed CSV manifest imports processing 500 delivery rows in ~0.1 seconds in local benchmarks.',
        'Shipped a 25-endpoint Go Fiber REST API with MongoDB alongside the React + Capacitor courier app.',
      ],
      id: [
        'Membangun perencana rute peta langsung dengan aturan kapasitas kendaraan & shift kerja kurir.',
        'Membuat fitur impor manifest CSV 500 baris dalam waktu sekitar 0,1 detik pada uji lokal.',
        'Merilis REST API Go Fiber 25 endpoint dengan MongoDB serta aplikasi mobile React + Capacitor.',
      ],
    },
    stack: ['React', 'Capacitor', 'Go Fiber', 'MongoDB'],
  },
  {
    id: 'diskominfo',
    projectKey: 'diskominfo',
    category: 'software',
    media: {
      src: '/media/diskominfo.jpg',
      slotFile: 'diskominfo.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'Diskominfo Kota Pematangsiantar web portal screenshot',
        id: 'Screenshot portal web Diskominfo Kota Pematangsiantar',
      },
      hint: {
        en: 'Public portal or Laravel admin screenshot',
        id: 'Screenshot halaman depan portal atau admin panel',
      },
    },
    title: 'Diskominfo Kota Pematangsiantar',
    subtitle: {
      en: 'City Portal, Laravel 13 CMS & Team PM',
      id: 'Portal Kota Laravel 13 & PM Tim',
    },
    role: {
      en: 'Full-Stack Developer & Project Manager',
      id: 'Full-Stack Developer & Project Manager',
    },
    period: 'Jun – Aug 2026',
    metricBadge: {
      en: '24 modules · 10-person team',
      id: '24 modul · tim 10 orang',
    },
    context: {
      en: 'Led a 10-student cross-campus team and engineered the full-stack rebuild of Pematangsiantar’s municipal portal from legacy CodeIgniter 3 to Laravel 13 and MySQL 8.0.',
      id: 'Memimpin tim 10 mahasiswa lintas kampus sekaligus mengerjakan migrasi full-stack portal resmi Pemko Pematangsiantar dari CodeIgniter 3 ke Laravel 13 dan MySQL 8.0.',
    },
    deliverables: {
      en: [
        'Migrated all 11 public portal sections and 13 admin CMS modules to Laravel 13, MySQL 8.0, and Docker.',
        'Integrated Cloudflare Turnstile protection, Google Maps embeds, and automated SMTP subscriber mail.',
        'Managed sprints, UI/UX handoffs, and DB documentation end-to-end in GitHub Project through live launch at diskominfo.pematangsiantar.go.id.',
      ],
      id: [
        'Migrasi seluruh 11 halaman publik dan 13 modul admin ke Laravel 13, MySQL 8.0, serta Docker.',
        'Mengintegrasikan Cloudflare Turnstile, Google Maps, dan pengiriman email pelanggan lewat SMTP.',
        'Mengelola sprint, sinkronisasi UI/UX, dan dokumentasi DB via GitHub Project hingga tayang stabil di diskominfo.pematangsiantar.go.id.',
      ],
    },
    stack: ['Laravel 13', 'MySQL 8.0', 'Docker', 'Cloudflare', 'GitHub Project'],
    link: {
      url: 'https://diskominfo.pematangsiantar.go.id',
      label: { en: 'Live portal', id: 'Buka portal' },
    },
  },
  {
    id: 'maya',
    projectKey: 'maya',
    category: 'software',
    media: {
      src: '/media/maya.png',
      slotFile: 'maya.png',
      aspectLabel: '4:3',
      alt: {
        en: 'M.A.Y.A. multi-device dashboard and Android app preview',
        id: 'Screenshot dashboard dan aplikasi Android M.A.Y.A.',
      },
      hint: {
        en: 'Dashboard web UI, APK screen, or ecosystem diagram',
        id: 'Screenshot UI web, layar APK Android, atau diagram sistem',
      },
    },
    title: 'M.A.Y.A.',
    subtitle: {
      en: 'Multi-Device AI & Remote Ecosystem',
      id: 'Ekosistem Asisten AI & Kendali Perangkat',
    },
    role: {
      en: 'Ecosystem & AI Systems Architect',
      id: 'Arsitek Ekosistem & Sistem AI',
    },
    period: '2026',
    metricBadge: {
      en: '4-tier · Gemini 2.5',
      id: '4 lapis · Gemini 2.5',
    },
    context: {
      en: 'Built a private multi-device ecosystem linking an Android Capacitor client, Windows background daemon, ASP.NET Core SignalR hub, Google Gemini 2.5 Flash agent, and PostgreSQL 16 over Cloudflare Tunnel.',
      id: 'Membangun ekosistem pribadi lintas perangkat yang menghubungkan aplikasi Android Capacitor, daemon Windows, ASP.NET Core SignalR hub, agen Google Gemini 2.5 Flash, dan PostgreSQL 16 via Cloudflare Tunnel.',
    },
    deliverables: {
      en: [
        'Engineered real-time SignalR WSS Hub (.NET) bridging React 19 UI, Capacitor 7 APK (maya-v3), and Windows media/telemetry daemon.',
        'Orchestrated Gemini 2.5 Flash tool-calling, persistent PostgreSQL memory retrieval, Gmail/Calendar sync, and AES-256-GCM vault.',
        'Implemented Firebase FCM Find My Phone alerts overriding silent mode alongside versioned PowerShell APK release automation.',
      ],
      id: [
        'Membangun SignalR WSS Hub (.NET) real-time yang menjembatani UI React 19, APK Capacitor 7 (maya-v3), dan daemon Windows.',
        'Merancang alur tool-calling Gemini 2.5 Flash, bank memori adaptif PostgreSQL, OAuth Gmail/Calendar, dan brankas AES-256-GCM.',
        'Mengimplementasikan alarm darurat Firebase FCM Find My Phone serta otomasi arsip build APK lewat PowerShell.',
      ],
    },
    stack: ['.NET', 'React', 'Capacitor', 'Gemini 2.5', 'PostgreSQL', 'Cloudflare'],
  },
  {
    id: 'strayline',
    projectKey: 'strayline',
    category: 'ai-data',
    media: {
      src: '/media/strayline.jpg',
      slotFile: 'strayline.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'Strayline 5-page risk screening web dashboard screenshot',
        id: 'Screenshot antarmuka dashboard web risk screening Strayline',
      },
      hint: {
        en: 'Strayline Bento Dashboard UI screenshot',
        id: 'Screenshot Bento Dashboard UI Strayline',
      },
    },
    title: 'Strayline',
    subtitle: {
      en: 'Isolation Forest Risk & EDA Platform',
      id: 'Platform Risk Screening & EDA Isolation Forest',
    },
    role: {
      en: 'ML & Full-Stack Developer',
      id: 'ML & Full-Stack Developer',
    },
    period: '2026',
    metricBadge: {
      en: '2,537 rows · 0–100 risk',
      id: '2.537 baris · skor 0–100',
    },
    context: {
      en: 'Transaction anomaly-detection dashboard powered by an Isolation Forest engine (2,537-transaction EDA, 2,399 clean baseline rows), FastAPI REST endpoints, and a 5-page bento UI.',
      id: 'Aplikasi pemeriksaan risiko transaksi bertenaga model Isolation Forest (EDA 2.537 transaksi, 2.399 baseline bersih), FastAPI REST, dan antarmuka bento 5 halaman.',
    },
    deliverables: {
      en: [
        'Trained Isolation Forest anomaly scoring (0–100 scale) explaining key behavioral risk factors for single checks & batch CSV reviews.',
        'Conducted correlation/feature-distribution EDA and enforced strict 5-feature behavioral CSV schema validation.',
        'Built FastAPI endpoints alongside 5 dark-matte dashboard views with lightweight SVG telemetry charts.',
      ],
      id: [
        'Melatih model Isolation Forest (skor 0–100) lengkap dengan penjelasan faktor perilaku penyebab anomali per transaksi maupun batch CSV.',
        'Melakukan EDA matriks korelasi & sebaran fitur serta validasi ketat 5 fitur perilaku pada impor CSV.',
        'Membangun API FastAPI bersama 5 halaman antarmuka bento dan grafik analitik SVG ringan.',
      ],
    },
    stack: ['Python', 'Scikit-Learn', 'FastAPI', 'Pandas / EDA', 'REST API'],
  },
  {
    id: 'quadrals',
    projectKey: 'quadrals',
    category: 'ai-data',
    media: {
      src: '/media/quadrals-software.png',
      slotFile: 'quadrals-software.png',
      aspectLabel: '4:3',
      alt: {
        en: 'QuadraLS POS Sandbox UI and Swagger API docs screenshot',
        id: 'Screenshot UI POS Sandbox dan Swagger /docs QuadraLS',
      },
      hint: {
        en: 'POS Sandbox UI or Swagger /docs screen',
        id: 'Screenshot UI POS Sandbox atau Swagger /docs',
      },
    },
    title: 'QuadraLS',
    subtitle: {
      en: 'POS Upsell Recommender & SaaS API',
      id: 'Mesin Rekomendasi POS & API SaaS',
    },
    role: {
      en: 'ML & Backend Systems Engineer',
      id: 'ML & Backend Systems Engineer',
    },
    period: '2026',
    metricBadge: {
      en: 'HitRate@5 0.517 · 22 pytest',
      id: 'HitRate@5 0,517 · 22 pytest',
    },
    context: {
      en: 'Multi-tenant B2B POS upsell platform combining FastAPI + PostgreSQL 16 JSONB + Redis 7 with Hybrid Dual Regularized Least Squares recommendation models benchmarked under 5-fold CV.',
      id: 'Platform SaaS POS B2B multi-tenant yang menggabungkan FastAPI + PostgreSQL 16 JSONB + Redis 7 dengan model rekomendasi Hybrid Dual Regularized Least Squares teruji 5-fold CV.',
    },
    deliverables: {
      en: [
        'Elevated ranking quality from Legacy Zero-Filled LS (NDCG@5 0.1217) to Hybrid Dual LS (NDCG@5 0.2853, HitRate@5 0.5174) with 5-fold CV.',
        'Engineered tenant-isolated FastAPI endpoints, Redis 7 async retraining workers, Alembic migrations, and Docker Compose.',
        'Built an interactive POS Sandbox web UI (/sandbox) & evaluation plots verified by 22 passing Pytest checks.',
      ],
      id: [
        'Meningkatkan NDCG@5 dari 0,1217 menjadi 0,2853 (HitRate@5 0,5174, RMSE 0,6743 Bias Ridge) lewat benchmark 5-fold CV.',
        'Membangun endpoint FastAPI terisolasi per tenant, caching/worker Redis 7, migrasi Alembic, dan Docker Compose.',
        'Menyediakan UI POS Sandbox (/sandbox) & skrip visualisasi heatmap rating yang lolos 22 pengujian Pytest.',
      ],
    },
    stack: ['Python', 'FastAPI', 'ALS / Ridge LS', 'PostgreSQL JSONB', 'Redis', 'Docker'],
  },
  {
    id: 'sawit',
    projectKey: 'sawit',
    category: 'software',
    media: {
      src: '/media/sawit.jpg',
      slotFile: 'sawit.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'SAWIT personal finance web application screenshot',
        id: 'Screenshot aplikasi keuangan SAWIT',
      },
      hint: {
        en: 'SAWIT web dashboard or budget tracker view',
        id: 'Screenshot dashboard web keuangan atau anggaran SAWIT',
      },
    },
    title: 'SAWIT (Sahabat Duwit)',
    subtitle: {
      en: 'AI Personal Finance SaaS & Capstone PM',
      id: 'Aplikasi Keuangan AI & PM Capstone',
    },
    role: {
      en: 'Full-Stack Engineer & Project Manager',
      id: 'Full-Stack Engineer & Project Manager',
    },
    period: 'Apr – Jun 2026',
    metricBadge: {
      en: '35 APIs · 95% AI acc',
      id: '35 API · Akurasi 95%',
    },
    context: {
      en: 'Directed a 6-person multidisciplinary DBS Foundation Coding Camp capstone team delivering a full-stack finance app (React.js, FastAPI, PostgreSQL) with IndoBERT + MLP expense categorization.',
      id: 'Memimpin tim capstone lintas disiplin 6 orang pada Coding Camp DBS Foundation membangun web keuangan (React.js, FastAPI, PostgreSQL) terintegrasi klasifikasi pengeluaran IndoBERT + MLP.',
    },
    deliverables: {
      en: [
        'Built responsive React.js UIs and a 35-endpoint FastAPI REST API connected to PostgreSQL.',
        'Integrated the team’s IndoBERT + MLP Indonesian NLP classifier (95% test accuracy across 6 spending categories) into live endpoints.',
        'Led sprint planning and GitHub Project milestones through final graduation launch at sahabatduwit.vercel.app.',
      ],
      id: [
        'Membangun antarmuka React.js responsif dan REST API FastAPI 35 endpoint yang terhubung ke PostgreSQL.',
        'Mengintegrasikan classifier IndoBERT + MLP (akurasi uji 95% di 6 kategori) dan rekomendasi finansial ke API produksi.',
        'Memimpin sprint, kontrak API, dan milestone tim 6 orang di GitHub Project hingga rilis di sahabatduwit.vercel.app.',
      ],
    },
    stack: ['React', 'FastAPI', 'PostgreSQL', 'IndoBERT + MLP', 'GitHub Project'],
    link: {
      url: 'https://sahabatduwit.vercel.app',
      label: { en: 'Live app', id: 'Buka aplikasi' },
    },
  },
  {
    id: 'campus-bpr',
    projectKey: 'campus-bpr',
    category: 'systems',
    media: {
      src: '/media/campus-bpr.png',
      slotFile: 'campus-bpr.png',
      aspectLabel: '4:3',
      alt: {
        en: 'Campus Academic Business Process Management report cover',
        id: 'Sampul laporan Tugas Besar Manajemen Proses Bisnis Akademik',
      },
      hint: {
        en: 'Campus Academic BPR report',
        id: 'Laporan Manajemen Proses Bisnis Akademik',
      },
    },
    title: 'Campus Academic Business Process Redesign',
    subtitle: {
      en: 'BPMN 2.0 Redesign & Queuing Audit',
      id: 'Redesain BPMN 2.0 & Audit Antrean',
    },
    role: {
      en: 'Business Process & Quantitative Analyst',
      id: 'Analis Proses Bisnis & Kuantitatif',
    },
    period: '2025 – 2026',
    metricBadge: {
      en: '3 BPMN · -30 min/student',
      id: '3 BPMN · -30 mnt/mhs',
    },
    context: {
      en: 'Collaborated in a 10-person team combining quantitative cycle-time/queuing analysis and BPMN 2.0 As-Is / To-Be redesign across lecturer assignment, course registration, and yudisium workflows.',
      id: 'Berkolaborasi dalam tim 10 orang memadukan audit waktu siklus/antrean kuantitatif dan redesain BPMN 2.0 As-Is / To-Be untuk penugasan dosen, pengisian KRS, serta yudisium.',
    },
    deliverables: {
      en: [
        'Modeled 3 end-to-end academic workflows as-is in BPMN 2.0, quantified baseline cycle times (3.5d registration, 17.5d graduation), and prioritized 9 systemic bottlenecks via Pareto analysis.',
        'Designed streamlined to-be BPMN 2.0 models applying redesign heuristics across actor handoffs.',
        'Simulated the redesigned flow removing 30 min manual review per student and cutting save-and-print time by 50%.',
      ],
      id: [
        'Memodelkan 3 alur akademik as-is dalam BPMN 2.0, mengukur cycle time awal (3,5 hari KRS, 17,5 hari yudisium), dan memprioritaskan 9 kendala lewat analisis Pareto.',
        'Merancang model proses to-be BPMN 2.0 berbasis heuristik redesain untuk menyederhanakan serah terima antar unit.',
        'Mensimulasikan perbaikan yang memangkas 30 menit review manual/mahasiswa serta mempercepat cetak dokumen hingga 50%.',
      ],
    },
    stack: ['BPMN 2.0', 'Pareto Analysis', 'Queuing Sim', 'Redesign Heuristics'],
  },
  {
    id: 'baa-automation',
    projectKey: 'baa-automation',
    category: 'systems',
    media: {
      src: '/media/baa-automation.png',
      slotFile: 'baa-automation.png',
      aspectLabel: '4:3',
      alt: {
        en: 'FITE Institut Teknologi Del official emblem for BAA letter automation',
        id: 'Logo resmi FITE Institut Teknologi Del untuk proyek otomasi surat BAA',
      },
      hint: {
        en: 'FITE IT Del',
        id: 'FITE IT Del',
      },
    },
    title: 'BAA FITE Administration Process Improvement',
    subtitle: {
      en: 'PM & Automated Letter Approval BPMN',
      id: 'PM & Otomasi Surat Akademik BAA',
    },
    role: {
      en: 'Project Manager & Process Analyst',
      id: 'Project Manager & Process Analyst',
    },
    period: '2026',
    metricBadge: {
      en: '3 letter rules · WBS & Cost',
      id: '3 aturan surat · WBS & Biaya',
    },
    context: {
      en: 'Served as Project Manager and Business Process Analyst in a 4-person team automating student academic letter approvals at Institut Teknologi Del.',
      id: 'Berperan sebagai Project Manager & Business Process Analyst di tim 4 orang untuk mengotomasi alur pengajuan surat akademik BAA di IT Del.',
    },
    deliverables: {
      en: [
        'Interviewed Academic Administration Bureau (BAA) stakeholders to capture functional & non-functional system requirements.',
        'Mapped student eligibility criteria (active status, credit load, study period) to the Campus IS database for 3 letter types (active, internship, MBKM) in to-be BPMN 2.0.',
        'Co-authored core PM artifacts: Scope & WBS, Cost Estimation & Baseline, plus Quality, Stakeholder, and Procurement Management docs.',
      ],
      id: [
        'Mewawancarai Biro Administrasi Akademik (BAA) untuk menyusun kebutuhan fungsional & non-fungsional sistem.',
        'Memetakan parameter kelayakan mahasiswa (status aktif, beban SKS, masa studi) ke database SIAKAD untuk 3 jenis surat (aktif, magang, MBKM) dalam BPMN 2.0.',
        'Menyusun dokumen tata kelola proyek: Scope & WBS, Estimasi & Baseline Biaya, Manajemen Kualitas, Stakeholder & Pengadaan.',
      ],
    },
    stack: ['BPMN 2.0', 'Requirements Docs', 'WBS & Cost Baseline', 'DB Mapping'],
  },
  {
    id: 'bsn-blueprint',
    projectKey: 'bsn-blueprint',
    category: 'systems',
    media: {
      src: '/media/bsn-blueprint.png',
      slotFile: 'bsn-blueprint.png',
      aspectLabel: '4:3',
      alt: {
        en: 'Bank Surya Nusantara IT Strategy & Governance Blueprint document',
        id: 'Dokumen IT Strategy & Governance Blueprint PT Bank Surya Nusantara',
      },
      hint: {
        en: 'BSN IT Strategy & Governance Blueprint',
        id: 'Dokumen IT Strategy & Governance Blueprint BSN',
      },
    },
    title: 'Bank Surya Nusantara (BSN)',
    subtitle: {
      en: '3-Year IT Strategy & Governance Blueprint',
      id: 'Cetak Biru Strategi & Tata Kelola TI',
    },
    role: {
      en: 'Project Lead (Case Study)',
      id: 'Project Lead (Studi Kasus)',
    },
    period: '2026',
    metricBadge: {
      en: 'CMMI 2.4 to 3.5',
      id: 'CMMI 2.4 ke 3.5',
    },
    context: {
      en: 'Led a 4-person consulting blueprint for a KBMI 2 bank case study (Rp 78T assets, 120 branches, 2.8M customers) aligning IT governance with Indonesian banking regulations.',
      id: 'Memimpin tim konsultan 4 orang menyusun cetak biru transformasi digital bank KBMI 2 (aset Rp 78T, 120 cabang, 2,8 juta nasabah).',
    },
    deliverables: {
      en: [
        'Scoped 6 transformation initiatives (Rp 85B CapEx, NPV +Rp 61.32B) and a phased roadmap raising CMMI maturity from 2.4 to 3.5.',
        'Designed decision rights & IT governance (COBIT 2019, Weill & Ross, NIST AI RMF) aligned to POJK 11/2022, UU PDP & SNAP BI.',
        'Coordinated cross-chapter integration including a 6-layer composable architecture targeting RTO < 90 min and RPO < 3 min.',
      ],
      id: [
        'Merancang 6 inisiatif strategis (CapEx Rp 85M, NPV +Rp 61,32M) dan roadmap peningkatan maturitas CMMI 2.4 ke 3.5.',
        'Menyusun tata kelola TI (COBIT 2019, Weill & Ross, NIST AI RMF) selaras regulasi POJK 11/2022, UU PDP & SNAP BI.',
        'Mengoordinasikan integrasi seluruh bab termasuk arsitektur composable 6-lapis dengan target RTO < 90 menit & RPO < 3 menit.',
      ],
    },
    stack: ['COBIT 2019', 'NIST AI RMF', 'POJK 11/2022', 'UU PDP'],
  },
  {
    id: 'openjob',
    projectKey: 'openjob',
    category: 'software',
    media: {
      src: '/media/openjob.png',
      slotFile: 'openjob.png',
      aspectLabel: '4:3',
      alt: {
        en: 'OpenJob Swagger API docs or Postman checks screenshot',
        id: 'Dokumentasi Swagger atau laporan uji Postman OpenJob',
      },
      hint: {
        en: 'Swagger UI or Postman 297 checks screenshot',
        id: 'Screenshot Swagger UI atau laporan 297 uji Postman',
      },
    },
    title: 'OpenJob API',
    subtitle: {
      en: 'Recruitment RESTful Backend',
      id: 'Backend RESTful Rekrutmen',
    },
    role: {
      en: 'Backend Engineer',
      id: 'Backend Engineer',
    },
    period: 'May – Jun 2026',
    metricBadge: {
      en: '42 endpoints · 297 checks',
      id: '42 endpoint · 297 uji',
    },
    context: {
      en: 'Scalable recruitment REST API engineered with Node.js, Express, PostgreSQL, Redis read caching, RabbitMQ async workers, and Docker Compose.',
      id: 'REST API rekrutmen dengan Node.js, Express, PostgreSQL, caching Redis, worker asinkron RabbitMQ, dan Docker Compose.',
    },
    deliverables: {
      en: [
        '42 REST endpoints covering authentication, JWT-protected routes, profiles, and application tracking.',
        'Added Redis read caching (44–67% faster local reads) and RabbitMQ async export workers.',
        'Documented full API contracts in Swagger and verified behavior with 297 passing Postman assertions.',
      ],
      id: [
        '42 endpoint Node.js, Express, dan PostgreSQL meliputi autentikasi JWT, profil pelamar, dan pelacakan lamaran.',
        'Cache Redis (baca 44–67% lebih cepat di uji lokal) serta worker RabbitMQ untuk ekspor asinkron.',
        'Didokumentasikan lengkap di Swagger dan lolos 297 assertion pengujian Postman.',
      ],
    },
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker'],
  },
  {
    id: 'nalarpublik',
    projectKey: 'nalarpublik',
    category: 'ai-data',
    media: {
      src: '/media/nalarpublik.jpg',
      slotFile: 'nalarpublik.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'NalarPublik interactive budget gap map and Next.js dashboard screenshot',
        id: 'Screenshot peta kesenjangan anggaran dan dashboard Next.js NalarPublik',
      },
      hint: {
        en: 'Budget Gap Map (/map), Simulator, or Admin Dashboard screenshot',
        id: 'Screenshot Peta Kesenjangan (/map), Simulator, atau Dasbor Admin',
      },
    },
    title: 'NalarPublik',
    subtitle: {
      en: 'Civic-Tech Budget & Gap Decision Platform',
      id: 'Platform Civic-Tech & Simulasi APBD',
    },
    role: {
      en: 'Full-Stack & Frontend Architect',
      id: 'Arsitek Full-Stack & Frontend',
    },
    period: '2026',
    metricBadge: {
      en: 'WIA 2026 · 4 districts',
      id: 'WIA 2026 · 4 kecamatan',
    },
    context: {
      en: 'Built a Civic-Tech Next.js 15 web application for Web In Action (WIA) 2026 turning Toba Regency APBD and BPS (Code 1212) data into public exploration tools and protected decision dashboards.',
      id: 'Aplikasi web Civic-Tech Next.js 15 untuk kompetisi Web In Action (WIA) 2026 yang menyajikan data APBD Kab. Toba dan BPS (Kode 1212) dalam peta interaktif, simulator warga, dan dasbor keputusan.',
    },
    deliverables: {
      en: [
        'Engineered Next.js 15.5 (App Router, Turbopack), TypeScript, Tailwind CSS v4, and Zustand routes (/map, /simulator, /compare, /open-data) over embedded SQLite.',
        'Built interactive React-Leaflet district gap maps (Balige, Laguboti, Porsea, Habinsaran), Recharts comparisons, 100%-quota sliders, and CSV open-data downloads.',
        'Secured /admin budget reallocation & report views with HTTP-Only session cookies and Next.js middleware (src/middleware.ts).',
      ],
      id: [
        'Membangun rute publik Next.js 15.5 (App Router, Turbopack), TypeScript, Tailwind CSS v4, dan Zustand (/map, /simulator, /compare, /open-data) dengan SQLite tertanam.',
        'Mengimplementasikan peta interaktif React-Leaflet 4 kecamatan Toba, grafik Recharts, simulator kuota 100%, serta ekspor dataset CSV.',
        'Mengamankan rute dasbor admin /admin lewat HTTP-Only session cookie dan middleware proteksi Next.js (src/middleware.ts).',
      ],
    },
    stack: ['Next.js', 'TypeScript', 'TailwindCSS', 'SQLite', 'Leaflet / Recharts', 'Zustand'],
    link: {
      url: 'https://github.com/RonyPangaribuan/NalarPublik',
      label: { en: 'Repository', id: 'Repositori' },
    },
  },
];

export const EDUCATIONS: EducationEntry[] = [
  {
    id: 'edu-del',
    institution: 'Institut Teknologi Del',
    logo: '/media/logos/it-del.jpg',
    degree: {
      en: 'Undergraduate in Information Systems · GPA 3.49 / 4.00',
      id: 'Mahasiswa Sistem Informasi · IPK 3,49 / 4,00',
    },
    period: {
      en: 'Batch 2024',
      id: 'Angkatan 2024',
    },
    location: 'Laguboti, North Sumatra',
    highlight: {
      en: 'GPA 3.49 / 4.00',
      id: 'IPK 3,49 / 4,00',
    },
  },
  {
    id: 'edu-sma',
    institution: 'SMA RK Bintang Timur Pematang Siantar',
    logo: '/media/logos/bintang-timur.png',
    degree: {
      en: 'High School Diploma — Science',
      id: 'SMA Jurusan IPA',
    },
    period: {
      en: 'Class of 2024',
      id: 'Lulusan 2024',
    },
    location: 'Pematangsiantar, North Sumatra',
    highlight: {
      en: 'Science Track',
      id: 'Jurusan IPA',
    },
  },
];

export const LEADERSHIP_ITEMS: LeadershipEntry[] = [
  {
    id: 'lead-dec',
    title: {
      en: 'Vice Chairman',
      id: 'Wakil Ketua',
    },
    organization: 'Del English Club',
    period: 'Aug 2025 – Sep 2026',
    roleScope: { en: 'Student Organization', id: 'Organisasi Mahasiswa' },
    tags: ['~140 Candidates', '~80 Members', 'Student Gov Rep'],
    media: {
      src: '/media/lead-dec.png',
      slotFile: 'lead-dec.png',
      aspectLabel: '4:3',
      alt: {
        en: 'Del English Club official emblem',
        id: 'Logo resmi Del English Club',
      },
      hint: {
        en: 'Del English Club',
        id: 'Del English Club',
      },
    },
    detail: {
      en: 'Co-led recruitment of around 140 candidates, led weekly meetings for around 80 members, and represented the club in Student Government strategic meetings.',
      id: 'Memimpin rekrutmen sekitar 140 kandidat, membina pertemuan mingguan untuk sekitar 80 anggota, serta mewakili klub pada rapat strategis BEM/Student Government.',
    },
  },
  {
    id: 'lead-epiphania',
    title: {
      en: 'Vice Chairman, Epiphania Celebration Committee',
      id: 'Wakil Ketua Panitia Perayaan Epiphania',
    },
    organization: 'Yayasan Del',
    period: 'Dec 2025 – Jan 2026',
    roleScope: { en: 'Institutional Event', id: 'Kepanitiaan Institusi' },
    tags: ['Operational Planning', 'Cross-Functional Teams'],
    media: {
      src: '/media/lead-epiphania.jpg',
      slotFile: 'lead-epiphania.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'Yayasan Del official emblem',
        id: 'Logo resmi Yayasan Del',
      },
      hint: {
        en: 'Yayasan Del',
        id: 'Yayasan Del',
      },
    },
    detail: {
      en: 'Selected through a formal process to serve as Vice Chairman, overseeing operational planning and coordinating cross-functional teams for a large-scale institutional event.',
      id: 'Terpilih melalui seleksi formal untuk mengawasi perencanaan operasional dan mengoordinasikan tim lintas fungsi pada acara besar institusi Yayasan Del.',
    },
  },
  {
    id: 'lead-mentorship',
    title: {
      en: 'Freshmen Mentorship Committee (Health, Safety, & Logistics)',
      id: 'Panitia Pendamping Mahasiswa Baru (K3 & Logistik)',
    },
    organization: 'Himpunan Mahasiswa Sistem Informasi IT Del',
    period: 'Nov 2025 – Jan 2026',
    roleScope: { en: 'Peer Mentorship', id: 'Pendampingan & Logistik' },
    tags: ['Peer Mentorship', 'Health & Safety', 'Logistics Ops'],
    media: {
      src: '/media/lead-mentorship.png',
      slotFile: 'lead-mentorship.png',
      aspectLabel: '4:3',
      alt: {
        en: 'HIMSI IT Del official emblem',
        id: 'Logo resmi Himpunan Mahasiswa Sistem Informasi IT Del',
      },
      hint: {
        en: 'HIMSI IT Del',
        id: 'HIMSI IT Del',
      },
    },
    detail: {
      en: 'Acted as a peer mentor for the Information Systems freshmen orientation program, ensuring participant health and safety while managing technical logistics infrastructure for character development activities.',
      id: 'Berperan sebagai mentor pendamping program orientasi mahasiswa baru Sistem Informasi serta anggota divisi Health, Safety, and Logistics dalam menjaga keamanan peserta dan infrastruktur teknis kegiatan pembinaan karakter.',
    },
  },
];

export const AWARD_ITEMS: AwardEntry[] = [
  {
    id: 'award-pilmapres-2026',
    title: {
      en: 'Most Outstanding Student (PILMAPRES) 2026',
      id: 'Mahasiswa Berprestasi (PILMAPRES) 2026',
    },
    issuer: 'Institut Teknologi Del & LLDIKTI Region 1',
    year: '2026',
    category: { en: 'Academic & Leadership', id: 'Akademik & Prestasi' },
    tags: ['IT Del 2026', 'LLDIKTI Region 1'],
    media: {
      src: '/media/award-pilmapres.jpg',
      slotFile: 'award-pilmapres.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'PILMAPRES 2026 LLDIKTI Region 1 North Sumatra certificate',
        id: 'Sertifikat PILMAPRES 2026 LLDIKTI Wilayah 1 Sumatera Utara',
      },
      hint: {
        en: 'PILMAPRES 2026 certificate',
        id: 'Sertifikat PILMAPRES 2026',
      },
    },
    detail: {
      en: 'Recognized as Most Outstanding Student representing Institut Teknologi Del at PILMAPRES LLDIKTI Region 1 North Sumatra in 2026.',
      id: 'Terpilih sebagai Mahasiswa Berprestasi perwakilan Institut Teknologi Del pada PILMAPRES tingkat LLDIKTI Wilayah 1 Sumatera Utara tahun 2026.',
    },
  },
  {
    id: 'award-pilmapres-2025',
    title: {
      en: 'Most Outstanding Student (PILMAPRES) 2025',
      id: 'Mahasiswa Berprestasi (PILMAPRES) 2025',
    },
    issuer: 'Institut Teknologi Del & LLDIKTI Region 1',
    year: '2025',
    category: { en: 'Academic & Leadership', id: 'Akademik & Prestasi' },
    tags: ['IT Del 2025', 'LLDIKTI Region 1'],
    media: {
      src: '/media/award-pilmapres-2025.jpg',
      slotFile: 'award-pilmapres-2025.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'PILMAPRES 2025 LLDIKTI Region 1 North Sumatra certificate',
        id: 'Sertifikat PILMAPRES 2025 LLDIKTI Wilayah 1 Sumatera Utara',
      },
      hint: {
        en: 'PILMAPRES 2025 certificate',
        id: 'Sertifikat PILMAPRES 2025',
      },
    },
    detail: {
      en: 'Recognized as Most Outstanding Student representing Institut Teknologi Del at PILMAPRES LLDIKTI Region 1 North Sumatra in 2025.',
      id: 'Terpilih sebagai Mahasiswa Berprestasi perwakilan Institut Teknologi Del pada PILMAPRES tingkat LLDIKTI Wilayah 1 Sumatera Utara tahun 2025.',
    },
  },
  {
    id: 'award-gemastik-xix',
    title: {
      en: 'GEMASTIK XIX Institutional Representative',
      id: 'Delegasi Institusi GEMASTIK XIX',
    },
    issuer: 'GEMASTIK XIX (National ICT Competition)',
    year: '2026',
    category: { en: 'National Competition', id: 'Kompetisi Nasional' },
    tags: ['Software Development', '2026'],
    media: {
      src: '/media/award-gemastik-xix.png',
      slotFile: 'award-gemastik-xix.png',
      aspectLabel: '4:3',
      alt: {
        en: 'GEMASTIK XIX 2026 official emblem',
        id: 'Logo resmi GEMASTIK XIX 2026',
      },
      hint: {
        en: 'GEMASTIK XIX emblem',
        id: 'Logo GEMASTIK XIX',
      },
    },
    detail: {
      en: 'Selected as Institut Teknologi Del institutional representative for GEMASTIK XIX in the Software Development division.',
      id: 'Mewakili Institut Teknologi Del sebagai delegasi resmi pada cabang Pengembangan Perangkat Lunak GEMASTIK XIX.',
    },
  },
  {
    id: 'award-gemastik-xviii',
    title: {
      en: 'GEMASTIK XVIII Institutional Representative',
      id: 'Delegasi Institusi GEMASTIK XVIII',
    },
    issuer: 'GEMASTIK XVIII (National ICT Competition)',
    year: '2025',
    category: { en: 'National Competition', id: 'Kompetisi Nasional' },
    tags: ['ICT Business Plan', '2025'],
    media: {
      src: '/media/award-gemastik.jpg',
      slotFile: 'award-gemastik.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'GEMASTIK XVIII 2025 official certificate',
        id: 'Sertifikat resmi GEMASTIK XVIII 2025',
      },
      hint: {
        en: 'GEMASTIK XVIII certificate',
        id: 'Sertifikat GEMASTIK XVIII',
      },
    },
    detail: {
      en: 'Selected as Institut Teknologi Del institutional representative for GEMASTIK XVIII in the ICT Business Plan division.',
      id: 'Mewakili Institut Teknologi Del sebagai delegasi resmi pada cabang Bisnis TIK GEMASTIK XVIII.',
    },
  },
  {
    id: 'award-debate',
    title: {
      en: 'Best Adjudicator',
      id: 'Best Adjudicator',
    },
    issuer: 'Del Debate Championship',
    year: '2025',
    category: { en: 'Debate Honor', id: 'Penghargaan Debat' },
    tags: ['Adjudication', 'Critical Analysis'],
    media: {
      src: '/media/award-debate.jpg',
      slotFile: 'award-debate.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'Best Adjudicator award at Del Debate Championship',
        id: 'Piagam Best Adjudicator Del Debate Championship',
      },
      hint: {
        en: 'Debate award photo or certificate (optional)',
        id: 'Foto atau piagam Best Adjudicator (opsional)',
      },
    },
    detail: {
      en: 'Awarded Best Adjudicator at Del Debate Championship for structured argument evaluation and tournament judging.',
      id: 'Meraih penghargaan Best Adjudicator pada Del Debate Championship atas ketajaman evaluasi argumen dan penjurian turnamen.',
    },
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cert-dbs',
    brand: 'dbs-dicoding',
    title: 'Coding Camp 2026 — Full-Stack Web Developer',
    issuer: 'Dicoding & DBS Foundation',
    year: '2026',
    credentialUrl: 'https://drive.google.com/file/d/1-dW44bcEoyVldWCfwZ-mpgJqu0QdR5em/view?usp=drivesdk',
    focus: { en: 'Full-Stack Web', id: 'Web Full-Stack' },
    media: {
      src: undefined,
      slotFile: 'cert-dbs.webp',
      aspectLabel: '4:3',
      alt: {
        en: 'Coding Camp 2026 DBS Foundation Certificate',
        id: 'Sertifikat Coding Camp 2026 DBS Foundation',
      },
      hint: {
        en: 'Upload DBS Coding Camp certificate',
        id: 'Upload gambar sertifikat DBS Coding Camp',
      },
    },
  },
  {
    id: 'cert-aws',
    brand: 'aws',
    title: 'AWS AI Academy 2026',
    issuer: 'Dicoding & AWS',
    year: '2026',
    credentialId: 'AWS2026/L1-AI-0160',
    credentialUrl: 'https://drive.google.com/file/d/1_4Rde3TGCM8AkqeWmmQrKETShiNZjvlw/view',
    focus: { en: 'Cloud & AI', id: 'Cloud & AI' },
    media: {
      src: '/media/cert-aws.png',
      slotFile: 'cert-aws.png',
      aspectLabel: '4:3',
      alt: {
        en: 'AWS AI Academy 2026 Certificate',
        id: 'Sertifikat AWS AI Academy 2026',
      },
      hint: {
        en: 'Upload AWS AI Academy certificate',
        id: 'Upload gambar sertifikat AWS AI Academy',
      },
    },
  },
  {
    id: 'cert-ekraf',
    brand: 'ekraf-dicoding',
    title: 'Badan Ekraf Digital Talent 2026',
    issuer: 'Dicoding & Kemenekraf RI',
    year: '2026',
    credentialUrl: 'https://srikandi.arsip.go.id/result-scan/tU7szXI35CHJZbxgUf4ERQ',
    focus: { en: 'Digital Talent', id: 'Talenta Digital' },
    media: {
      src: undefined,
      slotFile: 'cert-ekraf.webp',
      aspectLabel: '4:3',
      alt: {
        en: 'Badan Ekraf Digital Talent 2026 Certificate',
        id: 'Sertifikat Badan Ekraf Digital Talent 2026',
      },
      hint: {
        en: 'Upload Kemenekraf Digital Talent certificate',
        id: 'Upload sertifikat Badan Ekraf Digital Talent',
      },
    },
  },
  {
    id: 'cert-microsoft',
    brand: 'microsoft',
    title: 'Microsoft Elevate Training Center',
    issuer: 'Dicoding & Microsoft Elevate',
    year: '2026',
    credentialId: 'PREJYOLKO2',
    credentialUrl: 'https://www.dicoding.com/elevate/certificates/PREJYOLKO2',
    focus: { en: 'Enterprise Tech', id: 'Teknologi Enterprise' },
    media: {
      src: undefined,
      slotFile: 'cert-microsoft.webp',
      aspectLabel: '4:3',
      alt: {
        en: 'Microsoft Elevate Training Center Certificate',
        id: 'Sertifikat Microsoft Elevate Training Center',
      },
      hint: {
        en: 'Upload Microsoft Elevate certificate',
        id: 'Upload sertifikat Microsoft Elevate',
      },
    },
  },
  {
    id: 'cert-bigdata',
    brand: 'ibm',
    title: 'Big Data Foundations — Level 2',
    issuer: 'IBM Skills Network',
    year: '2025–2026',
    credentialUrl: 'https://www.credly.com/badges/449df32a-d2d5-406c-91c3-d94c204d4466',
    focus: { en: 'Data Foundations', id: 'Dasar Big Data' },
    media: {
      src: '/media/cert-bigdata.png',
      slotFile: 'cert-bigdata.png',
      aspectLabel: '4:3',
      alt: {
        en: 'Big Data Foundations Level 2 Certificate',
        id: 'Sertifikat Big Data Foundations Level 2',
      },
      hint: {
        en: 'Upload Big Data Level 2 certificate',
        id: 'Upload sertifikat Big Data Level 2',
      },
    },
  },
  {
    id: 'cert-google-arcade',
    brand: 'google',
    title: 'Arcade - GEAR',
    issuer: 'Google',
    year: 'Jul 2026',
    credentialUrl: 'https://developers.google.com/profile/badges/community/gear/arcade',
    focus: { en: 'Google Cloud Arcade', id: 'Google Cloud Arcade' },
    media: {
      src: '/media/cert-google-arcade.svg',
      slotFile: 'cert-google-arcade.svg',
      aspectLabel: '4:3',
      alt: {
        en: 'Google Arcade - GEAR credential',
        id: 'Kredensial Google Arcade - GEAR',
      },
      hint: {
        en: 'Upload Google Arcade - GEAR badge or certificate',
        id: 'Upload lencana atau sertifikat Google Arcade - GEAR',
      },
    },
  },
  {
    id: 'cert-cisco-cyber',
    brand: 'cisco',
    title: 'Junior Cybersecurity Analyst Career Path',
    issuer: 'Cisco Networking Academy',
    year: 'Jul 2026',
    credentialUrl: 'https://www.credly.com/badges/e24cb094-2e5c-45f6-8360-d9827d5ded52/public_url',
    focus: { en: 'Cybersecurity & Networks', id: 'Keamanan Siber & Jaringan' },
    media: {
      src: '/media/cert-cisco-cyber.png',
      slotFile: 'cert-cisco-cyber.png',
      aspectLabel: '4:3',
      alt: {
        en: 'Cisco Junior Cybersecurity Analyst Career Path certificate',
        id: 'Sertifikat Junior Cybersecurity Analyst Career Path Cisco',
      },
      hint: {
        en: 'Upload Cisco Cybersecurity Career Path certificate',
        id: 'Upload sertifikat Cisco Cybersecurity Career Path',
      },
    },
  },
  {
    id: 'cert-microsoft-markdown',
    brand: 'microsoft',
    title: 'Communicate effectively on GitHub using Markdown',
    issuer: 'Microsoft Learning',
    year: 'Mar 2026',
    credentialUrl: 'https://learn.microsoft.com/en-us/users/maxwellavindarumahorbo-9483/achievements/37llyn6h',
    focus: { en: 'Git & Documentation', id: 'Git & Dokumentasi' },
    media: {
      src: '/media/cert-microsoft-markdown.png',
      slotFile: 'cert-microsoft-markdown.png',
      aspectLabel: '4:3',
      alt: {
        en: 'Microsoft Learning Communicate effectively on GitHub using Markdown certificate',
        id: 'Sertifikat Communicate effectively on GitHub using Markdown Microsoft Learning',
      },
      hint: {
        en: 'Upload Microsoft Learning GitHub Markdown badge/certificate',
        id: 'Upload sertifikat GitHub Markdown Microsoft Learning',
      },
    },
  },
  {
    id: 'cert-ibm-genai',
    brand: 'ibm',
    title: 'Getting Started with Generative AI',
    issuer: 'IBM',
    year: 'Jan 2026',
    credentialId: '7a7e63af-3e86-401f-bb6c-ebe1ebd13d49',
    credentialUrl: 'https://www.credly.com/go/bQXqhK0m',
    focus: { en: 'Generative AI', id: 'AI Generatif' },
    media: {
      src: '/media/cert-ibm-genai.png',
      slotFile: 'cert-ibm-genai.png',
      aspectLabel: '4:3',
      alt: {
        en: 'IBM Getting Started with Generative AI certificate',
        id: 'Sertifikat IBM Getting Started with Generative AI',
      },
      hint: {
        en: 'Upload IBM Getting Started with Generative AI certificate',
        id: 'Upload sertifikat IBM Getting Started with Generative AI',
      },
    },
  },
];
