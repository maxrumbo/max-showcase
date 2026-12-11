export type Lang = 'en' | 'id';
export type NestedTabId =
  | 'work'
  | 'projects'
  | 'leadership'
  | 'awards'
  | 'certifications';
export type DisciplineId = 'engineering' | 'leadership' | 'systems';
export type ProjectCategory = 'software' | 'ai-ml' | 'data' | 'systems';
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

export interface ExperienceEntry {
  id: string;
  title: LocalizedText;
  organization: string;
  period: string;
  location: string;
  tags: string[];
  media: MediaConfig;
  bullets: {
    en: string[];
    id: string[];
  };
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
  contactEndpoint: '',
};

export const HERO_PORTRAIT: MediaConfig = {
  src: '/media/portrait.jpg',
  slotFile: 'portrait.jpg',
  aspectLabel: '1:1',
  alt: {
    en: 'Portrait of Maxwell Avinda Rumahorbo',
    id: 'Foto profil Maxwell Avinda Rumahorbo',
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
      work: { en: 'Work', id: 'Pengalaman' },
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
        software: { en: 'Software', id: 'Software' },
        aiMl: { en: 'AI / ML', id: 'AI / ML' },
        data: { en: 'Data', id: 'Data' },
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
    id: 'work-asdos-ads',
    title: {
      en: 'Student Academic Assistant — Algorithms & Data Structures',
      id: 'Asisten Akademik — Struktur Data & Algoritma',
    },
    organization: 'Institut Teknologi Del',
    period: 'Sep 2026 – Present',
    location: 'Laguboti',
    tags: ['C', 'Data Structures', 'GitHub Actions'],
    media: {
      src: undefined,
      slotFile: 'work-asdos-ads.webp',
      aspectLabel: '4:3',
      alt: {
        en: 'Algorithms and Data Structures practicum mentoring at IT Del',
        id: 'Praktikum Struktur Data dan Algoritma di IT Del',
      },
      hint: {
        en: 'Lab session or Certificate of Appreciation (optional)',
        id: 'Foto sesi praktikum atau sertifikat asdos (opsional)',
      },
    },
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
    id: 'work-diskominfo',
    title: {
      en: 'Full-Stack Developer Intern',
      id: 'Magang Full-Stack Developer',
    },
    organization: 'Diskominfo Kota Pematangsiantar',
    period: 'Jun – Aug 2026',
    location: 'Pematangsiantar',
    tags: ['Laravel 13', 'MySQL 8.0', 'Docker', 'GitHub Project'],
    media: {
      src: undefined,
      slotFile: 'work-diskominfo.webp',
      aspectLabel: '4:3',
      alt: {
        en: 'Internship documentation at Diskominfo Kota Pematangsiantar',
        id: 'Dokumentasi magang di Diskominfo Kota Pematangsiantar',
      },
      hint: {
        en: 'Team or internship photo (optional)',
        id: 'Foto tim atau dokumentasi magang (opsional)',
      },
    },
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
  {
    id: 'work-asdos-prosedural',
    title: {
      en: 'Student Academic Assistant — Procedural Programming',
      id: 'Asisten Akademik — Pemrograman Prosedural',
    },
    organization: 'Institut Teknologi Del',
    period: 'Jan – May 2026',
    location: 'Laguboti',
    tags: ['C', 'C#', 'Git', 'GitHub Actions'],
    media: {
      src: undefined,
      slotFile: 'work-asdos-prosedural.webp',
      aspectLabel: '4:3',
      alt: {
        en: 'Procedural Programming lab sessions at IT Del',
        id: 'Praktikum Pemrograman Prosedural di IT Del',
      },
      hint: {
        en: 'Tutorial photo or appreciation certificate (optional)',
        id: 'Foto kelas tutorial atau sertifikat asdos (opsional)',
      },
    },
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
    organization: 'Institut Teknologi Del',
    period: 'Aug – Dec 2025',
    location: 'Laguboti',
    tags: ['Flowgorithm', 'Java', 'Git', 'SDLC'],
    media: {
      src: undefined,
      slotFile: 'work-asdos-visual.webp',
      aspectLabel: '4:3',
      alt: {
        en: 'Visual Programming certificate and lab mentoring at IT Del',
        id: 'Sertifikat apresiasi dan praktikum Pemrograman Visual di IT Del',
      },
      hint: {
        en: 'Certificate of Appreciation or lab photo (optional)',
        id: 'Sertifikat apresiasi asdos atau foto praktikum (opsional)',
      },
    },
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
];

export const PROJECTS: ProjectItem[] = [
  // ================= SOFTWARE =================
  {
    id: 'maya-software',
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
      en: 'Multi-Device Assistant & Remote Ecosystem',
      id: 'Ekosistem Asisten & Kendali Lintas Perangkat',
    },
    role: {
      en: 'Ecosystem & App Engineer',
      id: 'Ecosystem & App Engineer',
    },
    period: '2026',
    metricBadge: {
      en: '4-tier ecosystem',
      id: 'Ekosistem 4 lapis',
    },
    context: {
      en: 'Built a private multi-device ecosystem linking an Android Capacitor client, Windows background daemon, ASP.NET Core SignalR hub, and PostgreSQL 16 over Cloudflare Tunnel.',
      id: 'Membangun ekosistem pribadi lintas perangkat yang menghubungkan aplikasi Android Capacitor, daemon Windows, ASP.NET Core SignalR hub, dan PostgreSQL 16 via Cloudflare Tunnel.',
    },
    deliverables: {
      en: [
        'Engineered real-time SignalR WSS Hub (.NET) bridging React 19 UI, Capacitor 7 APK (maya-v3), and Windows media/telemetry daemon.',
        'Implemented an AES-256-GCM encrypted password vault alongside high-priority Firebase FCM Find My Phone alerts that override silent mode.',
        'Connected Gmail & Google Calendar OAuth sync plus versioned PowerShell APK release automation (releases/maya-vN.apk).',
      ],
      id: [
        'Membangun SignalR WSS Hub (.NET) real-time yang menjembatani UI React 19, APK Capacitor 7 (maya-v3), dan daemon Windows.',
        'Mengimplementasikan brankas kata sandi terenkripsi AES-256-GCM serta alarm darurat Firebase FCM Find My Phone.',
        'Menghubungkan sinkronisasi OAuth Gmail & Google Calendar serta otomasi arsip build APK lewat script PowerShell.',
      ],
    },
    stack: ['.NET', 'React', 'Capacitor', 'PostgreSQL', 'Firebase FCM', 'Cloudflare'],
  },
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
    id: 'quadrals-software',
    projectKey: 'quadrals',
    category: 'software',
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
      en: 'Multi-Tenant B2B POS Menu API',
      id: 'API Menu POS B2B Multi-Tenant',
    },
    role: {
      en: 'Backend & API Engineer',
      id: 'Backend & API Engineer',
    },
    period: '2026',
    metricBadge: {
      en: '22 pytest passing',
      id: '22 pytest lulus',
    },
    context: {
      en: 'Multi-tenant B2B SaaS backend and interactive POS Sandbox serving menu cross-sell recommendations backed by FastAPI, PostgreSQL 16 JSONB, and Redis 7.',
      id: 'Backend SaaS B2B multi-tenant dan antarmuka POS Sandbox untuk rekomendasi menu upsell menggunakan FastAPI, PostgreSQL 16 JSONB, dan Redis 7.',
    },
    deliverables: {
      en: [
        'Engineered tenant-isolated FastAPI endpoints (/v1/admin/tenants, /v1/items, /v1/recommend) secured by API keys.',
        'Implemented Redis 7 caching/queue async training workers, Alembic migrations, and Docker Compose orchestration.',
        'Built an interactive POS Sandbox web UI (/sandbox) verified end-to-end with 22 passing automated Pytest checks.',
      ],
      id: [
        'Membangun endpoint FastAPI terisolasi per tenant dengan autentikasi X-API-Key & X-Admin-Secret.',
        'Menambahkan caching dan antrean worker Redis 7, migrasi DB Alembic, serta orkestrasi Docker Compose.',
        'Membuat antarmuka POS Sandbox web dan menguji seluruh alur layanan dengan 22 automated Pytest lulus.',
      ],
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', '22 Pytest'],
  },
  {
    id: 'strayline-software',
    projectKey: 'strayline',
    category: 'software',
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
      en: 'Risk Screening Web App & API',
      id: 'Aplikasi Web & API Risk Screening',
    },
    role: {
      en: 'Full-Stack Web Developer',
      id: 'Full-Stack Web Developer',
    },
    period: '2026',
    metricBadge: {
      en: '5-page bento app',
      id: 'App bento 5 halaman',
    },
    context: {
      en: 'Web risk-screening application built with a FastAPI REST backend (/docs) and a 5-page dark-matte bento client for real-time and batch transaction inspection.',
      id: 'Aplikasi web pemeriksaan risiko transaksi dengan backend REST API FastAPI (/docs) dan antarmuka bento 5 halaman untuk pengecekan real-time maupun batch.',
    },
    deliverables: {
      en: [
        'Developed FastAPI backend endpoints serving live transaction scoring, session review logging, and CSV downloads.',
        'Crafted 5 focused views (Dashboard, Transaction Check, CSV Import, Analytics, About) with zero-dependency SVG charts.',
        'Implemented batch CSV parsing, filter-by-status inspection modals, and template validation in vanilla JS.',
      ],
      id: [
        'Mengembangkan endpoint FastAPI untuk skor real-time, pencatatan keputusan tinjauan sesi, dan ekspor hasil.',
        'Membangun 5 halaman UI (Dashboard, Cek Transaksi, Impor Data, Analitik, Tentang) dengan grafik SVG ringan.',
        'Menyediakan unggah & validasi daftar transaksi .csv lengkap dengan filter status dan panel rincian.',
      ],
    },
    stack: ['FastAPI', 'Python', 'HTML/CSS/JS', 'REST API'],
  },
  {
    id: 'diskominfo-software',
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
      en: 'City Portal & Laravel 13 Admin CMS',
      id: 'Portal Publik Kota & CMS Admin Laravel 13',
    },
    role: {
      en: 'Sole Full-Stack Developer',
      id: 'Developer Full-Stack Utama',
    },
    period: 'Jun – Aug 2026',
    metricBadge: {
      en: '24 modules live',
      id: '24 modul aktif',
    },
    context: {
      en: 'Rebuilt the municipal web portal from legacy CodeIgniter 3 to a modern Laravel 13 and MySQL 8.0 full-stack application in production.',
      id: 'Membangun ulang portal web resmi pemerintah kota dari CodeIgniter 3 lama ke aplikasi full-stack Laravel 13 dan MySQL 8.0 di produksi.',
    },
    deliverables: {
      en: [
        'Migrated all 11 public portal sections and 13 admin CMS modules to Laravel 13 and MySQL 8.0.',
        'Integrated Cloudflare Turnstile bot protection, Google Maps embeds, and automated SMTP subscriber mail.',
        'Containerized the application stack with Docker for clean deployment at diskominfo.pematangsiantar.go.id.',
      ],
      id: [
        'Migrasi seluruh 11 bagian halaman publik dan 13 modul panel admin ke Laravel 13 dan MySQL 8.0.',
        'Mengintegrasikan Cloudflare Turnstile, Google Maps, dan pengiriman email pelanggan melalui SMTP.',
        'Mengemas runtime layanan dalam Docker agar siap tayang stabil di diskominfo.pematangsiantar.go.id.',
      ],
    },
    stack: ['Laravel 13', 'MySQL 8.0', 'Docker', 'Cloudflare'],
    link: {
      url: 'https://diskominfo.pematangsiantar.go.id',
      label: { en: 'Live portal', id: 'Buka portal' },
    },
  },
  {
    id: 'sawit-software',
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
      en: 'Personal Finance Web Application',
      id: 'Aplikasi Web Manajemen Keuangan',
    },
    role: {
      en: 'Full-Stack Developer',
      id: 'Full-Stack Developer',
    },
    period: 'Apr – Jun 2026',
    metricBadge: {
      en: '35 API endpoints',
      id: '35 endpoint API',
    },
    context: {
      en: 'Full-stack personal finance web app shipped as the DBS Foundation Coding Camp capstone using React.js, FastAPI, and PostgreSQL.',
      id: 'Aplikasi web pengelolaan keuangan pribadi untuk capstone Coding Camp DBS Foundation menggunakan React.js, FastAPI, dan PostgreSQL.',
    },
    deliverables: {
      en: [
        'Developed responsive React.js user interfaces for expense logging, budget tracking, and savings wishlists.',
        'Built a 35-endpoint FastAPI REST API connected to PostgreSQL with authenticated account flows.',
        'Wired frontend forms and charts to backend AI endpoints hosted live at sahabatduwit.vercel.app.',
      ],
      id: [
        'Membangun antarmuka React.js responsif untuk pencatatan pengeluaran, anggaran, dan target tabungan.',
        'Mengembangkan REST API FastAPI sebanyak 35 endpoint yang terhubung ke PostgreSQL dengan akun aman.',
        'Menghubungkan frontend ke layanan API inferensi AI dan merilis versi web di sahabatduwit.vercel.app.',
      ],
    },
    stack: ['React', 'FastAPI', 'PostgreSQL'],
    link: {
      url: 'https://sahabatduwit.vercel.app',
      label: { en: 'Live app', id: 'Buka aplikasi' },
    },
  },
  {
    id: 'openjob-software',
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
    id: 'nalarpublik-software',
    projectKey: 'nalarpublik',
    category: 'software',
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

  // ================= AI / ML =================
  {
    id: 'strayline-ai',
    projectKey: 'strayline',
    category: 'ai-ml',
    media: {
      src: '/media/strayline.jpg',
      slotFile: 'strayline.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'Strayline Isolation Forest score gauge and What-If explanation screen',
        id: 'Gauge skor Isolation Forest dan faktor penyebab Strayline',
      },
      hint: {
        en: 'Risk gauge & What-If cause explanation screenshot',
        id: 'Screenshot gauge skor waspada & penjelasan What-If',
      },
    },
    title: 'Strayline',
    subtitle: {
      en: 'Isolation Forest Anomaly Engine',
      id: 'Mesin Anomali Isolation Forest',
    },
    role: {
      en: 'ML & Risk Model Engineer',
      id: 'ML & Risk Model Engineer',
    },
    period: '2026',
    metricBadge: {
      en: '0–100 anomaly score',
      id: 'Skor anomali 0–100',
    },
    context: {
      en: 'Unsupervised fraud-anomaly scoring engine (risk_engine.py) calibrating 6 behavioral features into interpretable 0–100 scores and plain-language What-If attributions.',
      id: 'Mesin skor anomali unsupervised (risk_engine.py) yang mengkalibrasi 6 fitur perilaku menjadi skor 0–100 dan penjelasan faktor penyebab What-If.',
    },
    deliverables: {
      en: [
        'Trained an un-trimmed 6-feature Isolation Forest across 2,399 clean transactions mapped to 3 action thresholds (0–39, 40–74, 75–100).',
        'Built per-transaction What-If factor explainability translating outlier signals into understandable action guidance.',
        'Evaluated and retired earlier K-Means (k=3) & Random Forest (0.99) baselines after catching 100% label-encoded Location leakage (0.33 numeric-only accuracy).',
      ],
      id: [
        'Melatih Isolation Forest 6 fitur perilaku pada 2.399 transaksi bersih dengan kalibrasi 3 ambang status risiko (0–39, 40–74, 75–100).',
        'Menambahkan penjelasan What-If per transaksi agar pemicu skor waspada mudah dipahami tim pemeriksa.',
        'Mengaudit dan menghentikan model riset awal K-Means & RF setelah menemukan kebocoran label-encoding fitur Location (akurasi numerik murni 0,33).',
      ],
    },
    stack: ['Python', 'scikit-learn', 'IsolationForest', 'FastAPI'],
  },
  {
    id: 'quadrals-ai',
    projectKey: 'quadrals',
    category: 'ai-ml',
    media: {
      src: '/media/quadrals-ai.png',
      slotFile: 'quadrals-ai.png',
      aspectLabel: '4:3',
      alt: {
        en: 'QuadraLS recommendation model comparison chart',
        id: 'Grafik perbandingan performa model rekomendasi QuadraLS',
      },
      hint: {
        en: 'assets/charts/model_comparison.png or Top-5 output',
        id: 'Grafik model_comparison.png atau hasil Top-5 rekomendasi',
      },
    },
    title: 'QuadraLS',
    subtitle: {
      en: 'Regularized Least Squares Recommender',
      id: 'Mesin Rekomendasi Least Squares',
    },
    role: {
      en: 'Recommender Systems Engineer',
      id: 'Recommender Systems Engineer',
    },
    period: '2026',
    metricBadge: {
      en: 'NDCG@5 0.2853',
      id: 'NDCG@5 0,2853',
    },
    context: {
      en: 'Collaborative recommendation engine implementing ALS, Bias Ridge LS, Masked ALS, EASE, and Hybrid Dual LS serialized into portable .npz model artifacts.',
      id: 'Mesin rekomendasi kolaboratif menggunakan ALS, Bias Ridge LS, EASE, dan Hybrid Dual LS dengan penyimpanan artefak inferensi .npz.',
    },
    deliverables: {
      en: [
        'Elevated ranking quality from Legacy Zero-Filled LS (NDCG@5 0.1217) to Hybrid Dual LS (NDCG@5 0.2853, HitRate@5 0.5174).',
        'Built context-aware POS cross-sell inference scoring active cart_item_ids and meal_slot parameters at low latency.',
        'Structured clean model/adapter abstractions supporting both synchronous training CLI and Redis-backed retraining jobs.',
      ],
      id: [
        'Meningkatkan NDCG@5 dari baseline lama 0,1217 menjadi 0,2853 (HitRate@5 0,5174, RMSE 0,7013) dengan Hybrid Dual LS.',
        'Membangun inferensi cross-sell POS berbasis isi keranjang (cart_item_ids) dan slot waktu makan (meal_slot).',
        'Menyusun arsitektur model/adapter yang mendukung training sinkron maupun job ulang asinkron berbasis Redis.',
      ],
    },
    stack: ['Python', 'ALS / Ridge LS', 'EASE', 'NumPy'],
  },
  {
    id: 'sawit-ai',
    projectKey: 'sawit',
    category: 'ai-ml',
    media: {
      src: '/media/sawit.jpg',
      slotFile: 'sawit.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'SAWIT IndoBERT NLP expense categorization flow',
        id: 'Alur klasifikasi pengeluaran AI IndoBERT + MLP di SAWIT',
      },
      hint: {
        en: 'AI expense classification or recommendation screen',
        id: 'Screenshot fitur klasifikasi pengeluaran & rekomendasi AI',
      },
    },
    title: 'SAWIT (Sahabat Duwit)',
    subtitle: {
      en: 'IndoBERT + MLP Expense Classifier',
      id: 'Klasifikasi Pengeluaran IndoBERT + MLP',
    },
    role: {
      en: 'AI Integration Engineer',
      id: 'AI Integration Engineer',
    },
    period: 'Apr – Jun 2026',
    metricBadge: {
      en: '95% AI accuracy',
      id: 'Akurasi AI 95%',
    },
    context: {
      en: 'Operationalized Indonesian NLP expense categorization (IndoBERT + MLP) and personalized financial recommendations inside SAWIT’s production API.',
      id: 'Mengintegrasikan model klasifikasi teks bahasa Indonesia (IndoBERT + MLP) dan rekomendasi finansial terpersonalisasi ke API produksi SAWIT.',
    },
    deliverables: {
      en: [
        'Connected the team’s IndoBERT + MLP NLP classifier achieving 95% test accuracy across 6 spending categories.',
        'Exposed real-time expense text tagging and budget recommendation endpoints over FastAPI.',
        'Collaborated directly with ML contributors on inference payloads served to users at sahabatduwit.vercel.app.',
      ],
      id: [
        'Mengintegrasikan classifier IndoBERT + MLP dengan akurasi uji 95% di 6 kategori pengeluaran.',
        'Menyediakan endpoint inferensi otomatis dan rekomendasi finansial real-time di backend FastAPI.',
        'Menyelaraskan format payload model bersama tim AI agar berjalan mulus di sahabatduwit.vercel.app.',
      ],
    },
    stack: ['IndoBERT + MLP', 'Python', 'FastAPI'],
    link: {
      url: 'https://sahabatduwit.vercel.app',
      label: { en: 'Live app', id: 'Buka aplikasi' },
    },
  },
  {
    id: 'maya-ai',
    projectKey: 'maya',
    category: 'ai-ml',
    media: {
      src: '/media/maya.png',
      slotFile: 'maya.png',
      aspectLabel: '4:3',
      alt: {
        en: 'M.A.Y.A. Gemini 2.5 Flash AI chat and memory context diagram',
        id: 'Alur AI Gemini 2.5 Flash dan memori adaptif M.A.Y.A.',
      },
      hint: {
        en: 'AI assistant chat or voice command UI screenshot',
        id: 'Screenshot percakapan AI, memori, atau kontrol suara M.A.Y.A.',
      },
    },
    title: 'M.A.Y.A.',
    subtitle: {
      en: 'Context-Aware Gemini Tool Agent',
      id: 'Agen AI Kontekstual Gemini 2.5',
    },
    role: {
      en: 'AI Systems Architect',
      id: 'AI Systems Architect',
    },
    period: '2026',
    metricBadge: {
      en: 'Gemini 2.5 · Long Memory',
      id: 'Gemini 2.5 · Memori',
    },
    context: {
      en: 'Agentic personal assistant orchestrating Google Gemini 2.5 Flash function-calling tools, persistent long-term memory retrieval, and live device context.',
      id: 'Asisten AI personal berbasis Google Gemini 2.5 Flash dengan pemanggilan tool kendali laptop, memori jangka panjang adaptif, dan konteks perangkat real-time.',
    },
    deliverables: {
      en: [
        'Designed tool-calling flows translating voice or chat prompts into remote Windows media, volume, and app-launch commands via SignalR.',
        'Built an adaptive PostgreSQL memory bank retaining user preferences and feeding active CPU/battery telemetry into Gemini prompts.',
        'Integrated natural-language summarization across unread Gmail messages and Google Calendar schedules.',
      ],
      id: [
        'Merancang alur function-calling agar perintah teks atau suara memicu aksi media & aplikasi di laptop via SignalR.',
        'Membangun bank memori adaptif PostgreSQL serta menyuntikkan konteks telemetri perangkat dan jam lokal ke prompt Gemini.',
        'Menambahkan kapabilitas ringkasan email Gmail belum dibaca dan pengingat jadwal Google Calendar.',
      ],
    },
    stack: ['Gemini 2.5', 'PostgreSQL', 'SignalR'],
  },

  // ================= DATA =================
  {
    id: 'strayline-data',
    projectKey: 'strayline',
    category: 'data',
    media: {
      src: '/media/strayline.jpg',
      slotFile: 'strayline.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'Strayline transaction EDA correlation matrix and feature distribution',
        id: 'Matriks korelasi EDA dan distribusi fitur transaksi Strayline',
      },
      hint: {
        en: 'Correlation Matrix, Feature Distribution, or Analytics tab chart',
        id: 'Gambar Correlation Matrix, Feature Distribution, atau tab Analitik',
      },
    },
    title: 'Strayline',
    subtitle: {
      en: 'Transaction EDA & Risk Analytics',
      id: 'EDA Transaksi & Analitik Risiko',
    },
    role: {
      en: 'Data & Analytics Builder',
      id: 'Data & Analytics Builder',
    },
    period: '2026',
    metricBadge: {
      en: '2,537 rows · EDA',
      id: '2.537 baris · EDA',
    },
    context: {
      en: 'Exploratory analysis and batch screening pipeline examining 2,537 financial transactions (2,399 clean reference rows) across channel, amount, and behavior signals.',
      id: 'Eksplorasi data dan pipeline inspeksi batch atas 2.537 transaksi keuangan (2.399 data acuan bersih) pada sinyal perilaku, nominal, dan kanal.',
    },
    deliverables: {
      en: [
        'Produced correlation matrices and feature distributions in exploratory notebooks and exposed categorical encoding flaws before deployment.',
        'Defined strict 5-feature required CSV import validation (TransactionAmount, AccountBalance, TransactionDuration, LoginAttempts, CustomerAge).',
        'Created analytics breakdowns comparing flagged risk rates across channels, transaction types, and occupations.',
      ],
      id: [
        'Menyusun matriks korelasi serta sebaran fitur di notebook riset dan memvalidasi keandalan fitur numerik sebelum produksi.',
        'Merancang validasi skema batch CSV untuk 5 fitur perilaku wajib dan kolom opsional riwayat transaksi.',
        'Menyajikan analitik perbandingan rasio risiko per kanal transaksi, nominal, jenis transaksi, dan pekerjaan.',
      ],
    },
    stack: ['Python', 'Jupyter', 'Pandas / EDA', 'CSV Pipeline'],
  },
  {
    id: 'quadrals-data',
    projectKey: 'quadrals',
    category: 'data',
    media: {
      src: '/media/quadrals-data.png',
      slotFile: 'quadrals-data.png',
      aspectLabel: '4:3',
      alt: {
        en: 'QuadraLS user-item rating heatmap and 5-fold benchmark chart',
        id: 'Heatmap rating user-item dan grafik benchmark 5-fold QuadraLS',
      },
      hint: {
        en: 'user_item_heatmap.png or top_recommendations chart',
        id: 'Gambar user_item_heatmap.png atau grafik rekomendasi Top-5',
      },
    },
    title: 'QuadraLS',
    subtitle: {
      en: '5-Fold CV Benchmark & POS Telemetry',
      id: 'Evaluasi 5-Fold CV & Telemetri POS',
    },
    role: {
      en: 'Data & Evaluation Engineer',
      id: 'Data & Evaluation Engineer',
    },
    period: '2026',
    metricBadge: {
      en: 'RMSE 0.6743 · HitRate 0.5174',
      id: 'RMSE 0,6743 · HitRate 0,5174',
    },
    context: {
      en: 'Offline 5-fold cross-validation benchmark on UCI food_rating data paired with real-time POS conversion telemetry and user-item sparsity heatmaps.',
      id: 'Evaluasi 5-fold cross-validation pada dataset UCI food_rating lengkap dengan visualisasi heatmap rating serta telemetri konversi POS real-time.',
    },
    deliverables: {
      en: [
        'Benchmarked 4 models under 5-fold CV tracking RMSE (0.6743 Bias Ridge LS), MAE (0.5696), NDCG@5, and HitRate@5 (0.5174 Hybrid).',
        'Generated automated evaluation visualizations (benchmark bar charts, Top-5 plots, user-item heatmaps) via scripts/visualize.py.',
        'Modeled PostgreSQL 16 JSONB interaction schemas and instrumented /v1/analytics/summary for CTR, conversion rate & p95 latency.',
      ],
      id: [
        'Menguji 4 model dengan 5-fold CV mengukur RMSE (0,6743 Bias Ridge), MAE (0,5696), NDCG@5, dan HitRate@5 (0,5174 Hybrid).',
        'Menghasilkan grafik evaluasi otomatis (benchmark, rekomendasi Top-5, heatmap user-item) melalui scripts/visualize.py.',
        'Merancang skema interaksi PostgreSQL 16 JSONB dan metrik CTR, konversi, serta latensi p95 via /v1/analytics/summary.',
      ],
    },
    stack: ['Python', 'PostgreSQL JSONB', '5-Fold CV', 'Matplotlib'],
  },
  {
    id: 'campus-bpr-data',
    projectKey: 'campus-bpr',
    category: 'data',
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
    title: 'Campus Academic BPR',
    subtitle: {
      en: 'Pareto, Flow & Queuing Simulation',
      id: 'Analisis Kuantitatif Pareto & Antrean',
    },
    role: {
      en: 'Quantitative Process Analyst',
      id: 'Analis Kuantitatif Proses',
    },
    period: '2025 – 2026',
    metricBadge: {
      en: '-30 min review/student',
      id: '-30 mnt review/mhs',
    },
    context: {
      en: 'Quantitative cycle-time audit and queuing simulation diagnosing bottlenecks across university course registration, lecturer assignment, and yudisium workflows.',
      id: 'Audit waktu siklus kuantitatif dan simulasi antrean untuk mengurai bottleneck pada alur KRS, penugasan dosen, dan yudisium kampus.',
    },
    deliverables: {
      en: [
        'Classified value-added vs waste activities and prioritized 9 operational process issues via root-cause & Pareto analysis.',
        'Quantified baseline cycle times (3.5 days for course registration, 17.5 days for yudisium & graduation) via flow & queuing analysis.',
        'Simulated the redesigned workflow showing 30 min manual review removed per student and 50% faster save-and-print time.',
      ],
      id: [
        'Mengukur aktivitas value-added vs waste serta memprioritaskan 9 kendala operasional lewat root-cause & Pareto analysis.',
        'Mengukur cycle time as-is (3,5 hari pengisian KRS, 17,5 hari proses yudisium & wisuda) lewat analisis alur dan antrean.',
        'Mensimulasikan model perbaikan yang memangkas 30 menit review manual/mahasiswa dan separuh waktu cetak.',
      ],
    },
    stack: ['Pareto Analysis', 'Queuing Sim', 'Root Cause', 'Flow Analysis'],
  },

  // ================= SYSTEMS & LEAD =================
  {
    id: 'bsn-systems',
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
    id: 'campus-bpr-systems',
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
    title: 'Campus Academic BPR',
    subtitle: {
      en: 'As-Is / To-Be BPMN 2.0 Process Redesign',
      id: 'Redesain Proses Akademik BPMN 2.0',
    },
    role: {
      en: 'Business Process Analyst',
      id: 'Business Process Analyst',
    },
    period: '2025 – 2026',
    metricBadge: {
      en: '3 BPMN flows · 9 issues',
      id: '3 alur BPMN · 9 isu',
    },
    context: {
      en: 'Collaborated in a 10-person analysis team redesigning core academic workflows across lecturer assignment, course registration, and graduation clearance.',
      id: 'Berkolaborasi dalam tim analis 10 orang meredesain alur proses inti akademik: penugasan dosen, registrasi KRS, serta yudisium & wisuda.',
    },
    deliverables: {
      en: [
        'Modeled 3 end-to-end academic workflows as-is in BPMN 2.0 and logged 9 systemic bottlenecks in a formal issue register.',
        'Designed a streamlined to-be BPMN 2.0 model applying structured redesign heuristics across actor handoffs.',
        'Delivered actionable process documentation eliminating manual bottlenecks and cutting document save-and-print time in half.',
      ],
      id: [
        'Memodelkan 3 alur akademik inti as-is dalam BPMN 2.0 serta mencatat 9 hambatan proses dalam issue register.',
        'Merancang model proses to-be berbasis heuristik redesain untuk menyederhanakan serah terima antar unit.',
        'Menghasilkan dokumentasi perbaikan alur yang memangkas waktu cetak dokumen hingga separuhnya.',
      ],
    },
    stack: ['BPMN 2.0', 'Issue Register', 'Redesign Heuristics', 'BPR'],
  },
  {
    id: 'baa-automation-systems',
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
    title: 'BAA Process Improvement',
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
    id: 'diskominfo-systems',
    projectKey: 'diskominfo',
    category: 'systems',
    media: {
      src: '/media/diskominfo.jpg',
      slotFile: 'diskominfo.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'Diskominfo GitHub Project sprints and database documentation',
        id: 'Pengelolaan sprint GitHub Project dan dokumentasi DB Diskominfo',
      },
      hint: {
        en: 'GitHub Project board, DB ERD documentation, or team sync',
        id: 'Screenshot board GitHub Project atau dokumentasi basis data tim',
      },
    },
    title: 'Diskominfo Kota Pematangsiantar',
    subtitle: {
      en: '10-Member Cross-Campus Delivery PM',
      id: 'PM Delivery Tim 10 Orang Lintas Kampus',
    },
    role: {
      en: 'Project Manager',
      id: 'Project Manager',
    },
    period: 'Jun – Aug 2026',
    metricBadge: {
      en: '10-member team',
      id: 'Tim 10 orang',
    },
    context: {
      en: 'Coordinated a 10-student cross-campus internship team delivering the official city portal across UI/UX design, database documentation, and implementation.',
      id: 'Memimpin tim magang 10 mahasiswa lintas kampus yang mengerjakan desain UI/UX, dokumentasi basis data, dan rilis portal resmi pemerintah kota.',
    },
    deliverables: {
      en: [
        'Planned sprints, defined milestones, and tracked issue dependencies end-to-end inside GitHub Project.',
        'Ran daily coordination syncing UI/UX handoffs, relational database documentation, and full-stack build verification.',
        'Guided legacy cutover readiness and production delivery for public agency stakeholders.',
      ],
      id: [
        'Merencanakan sprint, menetapkan milestone, dan memantau progres pekerjaan melalui GitHub Project.',
        'Memimpin koordinasi harian lintas peran antara desain UI/UX, dokumentasi database, dan pengembangan web.',
        'Mengawal proses transisi dari sistem lama hingga rilis produksi bagi instansi pemerintah daerah.',
      ],
    },
    stack: ['GitHub Project', 'Sprint Planning', 'DB Documentation', 'UI/UX Sync'],
    link: {
      url: 'https://diskominfo.pematangsiantar.go.id',
      label: { en: 'Live portal', id: 'Buka portal' },
    },
  },
  {
    id: 'sawit-systems',
    projectKey: 'sawit',
    category: 'systems',
    media: {
      src: '/media/sawit.jpg',
      slotFile: 'sawit.jpg',
      aspectLabel: '4:3',
      alt: {
        en: 'SAWIT capstone GitHub Project management and sprint planning',
        id: 'Manajemen proyek capstone SAWIT dengan GitHub Project',
      },
      hint: {
        en: 'GitHub Project board or capstone presentation slide',
        id: 'Screenshot board GitHub Project atau slide presentasi capstone',
      },
    },
    title: 'SAWIT (Sahabat Duwit)',
    subtitle: {
      en: 'Multidisciplinary Capstone PM (6 Contributors)',
      id: 'PM Capstone Lintas Disiplin (Tim 6 Orang)',
    },
    role: {
      en: 'Project Manager',
      id: 'Project Manager',
    },
    period: 'Apr – Jun 2026',
    metricBadge: {
      en: '6-person team lead',
      id: 'Lead tim 6 orang',
    },
    context: {
      en: 'Directed a 6-person multidisciplinary capstone team spanning full-stack engineering, data science, and AI contributors at Coding Camp 2026.',
      id: 'Memimpin tim capstone 6 orang yang terdiri dari full-stack developer, data scientist, dan AI engineer pada program Coding Camp 2026.',
    },
    deliverables: {
      en: [
        'Ran agile sprints, backlog prioritization, and milestone sign-offs through GitHub Project.',
        'Aligned API contract handoffs between full-stack web engineers and data/AI modeling sub-teams.',
        'Delivered the capstone on schedule to pass DBS Foundation & Dicoding evaluation.',
      ],
      id: [
        'Mengelola sprint, prioritas backlog, dan pencapaian milestone tim melalui GitHub Project.',
        'Menyelaraskan kontrak integrasi antara sub-tim full-stack web dengan tim data science dan AI.',
        'Mengawal penyelesaian proyek tepat waktu untuk penilaian akhir Coding Camp DBS Foundation & Dicoding.',
      ],
    },
    stack: ['GitHub Project', 'Sprint Planning', 'Cross-Functional Lead'],
    link: {
      url: 'https://sahabatduwit.vercel.app',
      label: { en: 'Live app', id: 'Buka aplikasi' },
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
